import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export type TrackingStatus = 'confirmado' | 'preparando' | 'en_ruta' | 'entregado';
export type SupportCategory = 'pedido' | 'producto' | 'envio' | 'puntos' | 'otro';
export type TicketStatus = 'abierto' | 'en_revision' | 'resuelto';

export interface CustomerProfile {
  uid: string;
  email: string;
  displayName: string;
  pointsBalance: number;
  totalSpentSoles: number;
  ordersCount: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface CustomerOrder {
  orderId: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerPostal: string;
  itemLines: string[];
  subtotalSoles: number;
  shippingSoles: number;
  totalSoles: number;
  pointsEarned: number;
  trackingStatus: TrackingStatus;
  trackingCode: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface SupportTicket {
  ticketId: string;
  userId: string;
  orderId: string;
  category: SupportCategory;
  subject: string;
  message: string;
  status: TicketStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export function calculatePointsFromSoles(totalSoles: number): number {
  return Math.floor(Math.max(0, totalSoles) / 3);
}

export async function ensureUserProfile(
  user: User,
  fallbackDisplayName?: string
): Promise<CustomerProfile> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as CustomerProfile;
    }

    const email = (user.email || 'cliente@gidy.pet').slice(0, 160);
    const displayName = (
      fallbackDisplayName ||
      user.displayName ||
      email.split('@')[0] ||
      'Cliente Gidy'
    )
      .trim()
      .slice(0, 80);

    const initialData = {
      uid: user.uid,
      email,
      displayName: displayName || 'Cliente Gidy',
      pointsBalance: 0,
      totalSpentSoles: 0,
      ordersCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, initialData);
    const createdSnap = await getDoc(ref);
    if (createdSnap.exists()) {
      return createdSnap.data() as CustomerProfile;
    }

    return {
      uid: user.uid,
      email,
      displayName: initialData.displayName,
      pointsBalance: 0,
      totalSpentSoles: 0,
      ordersCount: 0,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserProfile(uid: string): Promise<CustomerProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as CustomerProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchUserOrders(uid: string): Promise<CustomerOrder[]> {
  const path = `users/${uid}/orders`;
  try {
    const q = query(
      collection(db, 'users', uid, 'orders'),
      where('userId', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    const list = snap.docs.map((d) => d.data() as CustomerOrder);
    return list.sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() ?? 0;
      const tb = b.createdAt?.toMillis?.() ?? 0;
      return tb - ta;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createCustomerOrder(params: {
  user: User;
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerPostal: string;
  itemLines: string[];
  subtotalSoles: number;
  shippingSoles: number;
  totalSoles: number;
}): Promise<{ orderId: string; pointsEarned: number; trackingCode: string }> {
  const { user, orderId } = params;
  const path = `users/${user.uid}/orders/${orderId}`;

  try {
    await ensureUserProfile(user, params.customerName);

    const pointsEarned = calculatePointsFromSoles(params.totalSoles);
    const trackingCode = `GD-TRK-${Math.floor(100000 + Math.random() * 899999)}`;

    const sanitizedLines = params.itemLines
      .slice(0, 20)
      .map((line) => line.trim().slice(0, 140))
      .filter(Boolean);

    const batch = writeBatch(db);
    const orderRef = doc(db, 'users', user.uid, 'orders', orderId);
    const userRef = doc(db, 'users', user.uid);

    batch.set(orderRef, {
      orderId,
      userId: user.uid,
      customerName: params.customerName.trim().slice(0, 100),
      customerPhone: params.customerPhone.trim().slice(0, 40),
      customerAddress: params.customerAddress.trim().slice(0, 200),
      customerPostal: params.customerPostal.trim().slice(0, 80),
      itemLines: sanitizedLines.length > 0 ? sanitizedLines : ['Pedido Gidy'],
      subtotalSoles: Number(params.subtotalSoles.toFixed(2)),
      shippingSoles: Number(params.shippingSoles.toFixed(2)),
      totalSoles: Number(params.totalSoles.toFixed(2)),
      pointsEarned,
      trackingStatus: 'confirmado' as TrackingStatus,
      trackingCode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    batch.update(userRef, {
      pointsBalance: increment(pointsEarned),
      totalSpentSoles: increment(Number(params.totalSoles.toFixed(2))),
      ordersCount: increment(1),
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
    return { orderId, pointsEarned, trackingCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function advanceOrderTrackingStatus(
  uid: string,
  orderId: string,
  nextStatus: TrackingStatus
): Promise<void> {
  const path = `users/${uid}/orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'orders', orderId), {
      trackingStatus: nextStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchSupportTickets(uid: string): Promise<SupportTicket[]> {
  const path = `users/${uid}/supportTickets`;
  try {
    const q = query(
      collection(db, 'users', uid, 'supportTickets'),
      where('userId', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    const list = snap.docs.map((d) => d.data() as SupportTicket);
    return list.sort((a, b) => {
      const ta = a.createdAt?.toMillis?.() ?? 0;
      const tb = b.createdAt?.toMillis?.() ?? 0;
      return tb - ta;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createSupportTicket(params: {
  user: User;
  orderId?: string;
  category: SupportCategory;
  subject: string;
  message: string;
}): Promise<string> {
  const ticketId = `SUP-${Date.now().toString(36).toUpperCase()}`;
  const path = `users/${params.user.uid}/supportTickets/${ticketId}`;
  try {
    await ensureUserProfile(params.user);

    await setDoc(doc(db, 'users', params.user.uid, 'supportTickets', ticketId), {
      ticketId,
      userId: params.user.uid,
      orderId: (params.orderId || '').trim().slice(0, 40),
      category: params.category,
      subject: params.subject.trim().slice(0, 120),
      message: params.message.trim().slice(0, 1000),
      status: 'abierto' as TicketStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ticketId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function resolveSupportTicket(
  uid: string,
  ticketId: string
): Promise<void> {
  const path = `users/${uid}/supportTickets/${ticketId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'supportTickets', ticketId), {
      status: 'resuelto' as TicketStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
