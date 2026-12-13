import React, { useCallback, useEffect, useState } from 'react';
import {
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  Award,
  CheckCircle2,
  LifeBuoy,
  LogOut,
  Package,
  RefreshCw,
  Truck,
  X,
} from 'lucide-react';
import { auth, googleProvider } from '../lib/firebase';
import {
  advanceOrderTrackingStatus,
  createSupportTicket,
  CustomerOrder,
  CustomerProfile,
  ensureUserProfile,
  fetchSupportTickets,
  fetchUserOrders,
  resolveSupportTicket,
  SupportCategory,
  SupportTicket,
  TrackingStatus,
} from '../services/storeAccountService';

interface AccountModalProps {
  open: boolean;
  user: FirebaseUser | null;
  authReady: boolean;
  profile: CustomerProfile | null;
  onProfileRefresh: () => Promise<void>;
  onClose: () => void;
  onNavigateCatalog: () => void;
}

type AccountTab = 'orders' | 'points' | 'support';

const TRACKING_STEPS: { id: TrackingStatus; label: string }[] = [
  { id: 'confirmado', label: 'Confirmado' },
  { id: 'preparando', label: 'Preparando' },
  { id: 'en_ruta', label: 'En camino' },
  { id: 'entregado', label: 'Entregado' },
];

function getNextTrackingStatus(current: TrackingStatus): TrackingStatus | null {
  if (current === 'confirmado') return 'preparando';
  if (current === 'preparando') return 'en_ruta';
  if (current === 'en_ruta') return 'entregado';
  return null;
}

function translateAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code)
      : '';

  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Correo o contraseña incorrectos. Verifica tus datos o crea una cuenta nueva.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'Ya existe una cuenta registrada con este correo. Inicia sesión arriba.';
  }
  if (code === 'auth/weak-password') {
    return 'La contraseña debe tener al menos 6 caracteres.';
  }
  if (code === 'auth/invalid-email') {
    return 'Ingresa un correo electrónico válido.';
  }
  if (code === 'auth/operation-not-allowed') {
    return 'El acceso con correo y contraseña aún no está habilitado en Firebase Authentication. Actívalo en Consola de Firebase (Authentication > Sign-in method > Correo electrónico/contraseña) o ingresa con Google abajo.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Se cerró la ventana de inicio de sesión antes de completar el acceso.';
  }
  return 'No se pudo completar el acceso. Inténtalo nuevamente.';
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  user,
  authReady,
  profile,
  onProfileRefresh,
  onClose,
  onNavigateCatalog,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  // Support form state
  const [supportCategory, setSupportCategory] = useState<SupportCategory>('pedido');
  const [supportOrderId, setSupportOrderId] = useState('');
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSubmitting, setSupportSubmitting] = useState(false);
  const [supportSuccess, setSupportSuccess] = useState<string | null>(null);
  const [supportError, setSupportError] = useState<string | null>(null);

  const loadAccountData = useCallback(async () => {
    if (!user) return;
    setDataLoading(true);
    try {
      const [ordersList, ticketsList] = await Promise.all([
        fetchUserOrders(user.uid),
        fetchSupportTickets(user.uid),
      ]);
      setOrders(ordersList);
      setTickets(ticketsList);
    } catch (err) {
      console.error(err);
    } finally {
      setDataLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && authReady && user) {
      void loadAccountData();
    }
  }, [open, authReady, user, loadAccountData]);

  if (!open) return null;

  const handleEmailAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      if (authMode === 'register') {
        const cred = await createUserWithEmailAndPassword(
          auth,
          emailInput.trim(),
          passwordInput
        );
        const displayName =
          nameInput.trim() || emailInput.trim().split('@')[0] || 'Cliente Gidy';
        await updateProfile(cred.user, { displayName });
        await ensureUserProfile(cred.user, displayName);
      } else {
        const cred = await signInWithEmailAndPassword(
          auth,
          emailInput.trim(),
          passwordInput
        );
        await ensureUserProfile(cred.user);
      }
      await onProfileRefresh();
      setPasswordInput('');
    } catch (err) {
      setAuthError(translateAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await ensureUserProfile(cred.user);
      await onProfileRefresh();
    } catch (err) {
      setAuthError(translateAuthError(err));
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setOrders([]);
    setTickets([]);
  };

  const handleAdvanceTracking = async (order: CustomerOrder) => {
    if (!user) return;
    const next = getNextTrackingStatus(order.trackingStatus);
    if (!next) return;
    setUpdatingOrderId(order.orderId);
    try {
      await advanceOrderTrackingStatus(user.uid, order.orderId, next);
      await loadAccountData();
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSupportError(null);
    setSupportSuccess(null);

    if (supportSubject.trim().length < 3) {
      setSupportError('El asunto debe tener al menos 3 caracteres.');
      return;
    }
    if (supportMessage.trim().length < 5) {
      setSupportError('Cuéntanos brevemente tu consulta (mínimo 5 caracteres).');
      return;
    }

    setSupportSubmitting(true);
    try {
      const createdId = await createSupportTicket({
        user,
        orderId: supportOrderId,
        category: supportCategory,
        subject: supportSubject,
        message: supportMessage,
      });
      setSupportSubject('');
      setSupportMessage('');
      setSupportOrderId('');
      setSupportSuccess(`Ticket ${createdId} enviado a soporte.`);
      await loadAccountData();
    } catch {
      setSupportError('No pudimos enviar el mensaje. Inténtalo de nuevo.');
    } finally {
      setSupportSubmitting(false);
    }
  };

  const handleResolveTicket = async (ticketId: string) => {
    if (!user) return;
    await resolveSupportTicket(user.uid, ticketId);
    await loadAccountData();
  };

  const pointsBalance = profile?.pointsBalance ?? 0;
  const totalSpentSoles = profile?.totalSpentSoles ?? 0;
  const ordersCount = profile?.ordersCount ?? orders.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cuenta Gidy"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl h-full bg-white shadow-2xl flex flex-col justify-between overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C25A0A]">
              Cuenta Gidy
            </p>
            <h2 className="font-archivo text-xl font-bold text-[#141619]">
              {user ? profile?.displayName || user.displayName || 'Mi Perfil' : 'Inicia sesión'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-medium text-slate-600 hover:text-[#141619] hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Salir</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar cuenta"
              className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!user ? (
            <div className="max-w-md mx-auto space-y-6 py-4">
              {/* Auth Switch */}
              <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F4F5F7] border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError(null);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    authMode === 'login'
                      ? 'bg-[#141619] text-white'
                      : 'text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthError(null);
                  }}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-[#141619] text-white'
                      : 'text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  Crear cuenta
                </button>
              </div>

              <p className="text-xs text-[#4B5563] leading-relaxed">
                Accede con tu correo y contraseña para hacer seguimiento de tus pedidos, contactar a soporte y acumular{' '}
                <strong className="text-[#141619]">1 punto por cada S/ 3 de compra</strong>.
              </p>

              {authError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 leading-relaxed">
                  {authError}
                </div>
              )}

              <form onSubmit={handleEmailAuthSubmit} className="space-y-4">
                {authMode === 'register' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      required
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Ej. Camila Paredes"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    required
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="tu@correo.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                    Contraseña
                  </label>
                  <input
                    required
                    type="password"
                    minLength={6}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 px-5 rounded-xl bg-[#C25A0A] hover:bg-[#A44906] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {authLoading
                    ? 'Procesando...'
                    : authMode === 'login'
                      ? 'Ingresar con correo'
                      : 'Registrarme en Gidy'}
                </button>
              </form>

              <div className="relative flex items-center py-1">
                <span className="flex-1 border-t border-slate-200" />
                <span className="px-3 text-[11px] text-slate-400">o</span>
                <span className="flex-1 border-t border-slate-200" />
              </div>

              <button
                type="button"
                disabled={authLoading}
                onClick={handleGoogleSignIn}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:border-[#141619] text-xs font-semibold text-[#141619] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Continuar con Google</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Loyalty Points Summary Card */}
              <div className="rounded-2xl bg-[#141619] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-white/60">
                    Récord de Puntos Gidy
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-archivo text-3xl font-bold text-[#F59E0B] tabular-nums">
                      {pointsBalance}
                    </span>
                    <span className="text-xs font-medium text-white/80">puntos acumulados</span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-white/70">
                    Se asigna 1 punto por cada S/ 3.00 de compra
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-white/10">
                  <div>
                    <p className="text-[11px] text-white/60">Compras totales</p>
                    <p className="text-sm font-semibold tabular-nums">
                      S/ {totalSpentSoles.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/60">Pedidos</p>
                    <p className="text-sm font-semibold tabular-nums">{ordersCount}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F4F5F7] border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'orders'
                      ? 'bg-white text-[#141619] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Seguimiento</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('points')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'points'
                      ? 'bg-white text-[#141619] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Mis Puntos</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('support')}
                  className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'support'
                      ? 'bg-white text-[#141619] shadow-sm'
                      : 'text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  <LifeBuoy className="w-3.5 h-3.5" />
                  <span>Soporte</span>
                </button>
              </div>

              {/* Tab 1: Orders & Live Tracking */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#141619]">
                      Pedidos anteriores y seguimiento
                    </h3>
                    <button
                      type="button"
                      onClick={() => void loadAccountData()}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7280] hover:text-[#141619] cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
                      <span>Actualizar</span>
                    </button>
                  </div>

                  {dataLoading && orders.length === 0 ? (
                    <p className="text-xs text-[#6B7280] py-8 text-center">
                      Cargando tus pedidos...
                    </p>
                  ) : orders.length === 0 ? (
                    <div className="border border-slate-200 rounded-2xl p-8 text-center space-y-3 bg-[#F7F8FA]">
                      <Package className="w-7 h-7 mx-auto text-[#C25A0A]" />
                      <p className="text-sm font-semibold text-[#141619]">
                        Aún no registras pedidos
                      </p>
                      <p className="text-xs text-[#4B5563] max-w-xs mx-auto">
                        Al realizar tu primera compra, verás aquí tu código de seguimiento, historial y puntos ganados.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateCatalog();
                        }}
                        className="mt-2 px-4 py-2 rounded-xl bg-[#C25A0A] text-white text-xs font-semibold hover:bg-[#A44906] transition-colors cursor-pointer"
                      >
                        Ir al Catálogo
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => {
                        const currentStepIdx = TRACKING_STEPS.findIndex(
                          (s) => s.id === order.trackingStatus
                        );
                        const nextStatus = getNextTrackingStatus(order.trackingStatus);
                        const dateStr = order.createdAt?.toDate
                          ? order.createdAt.toDate().toLocaleDateString('es-PE', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : 'Reciente';

                        return (
                          <div
                            key={order.orderId}
                            className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 bg-white"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-xs font-bold text-[#141619] tabular-nums">
                                  Pedido #{order.orderId}
                                </p>
                                <p className="text-[11px] text-[#6B7280] mt-0.5">
                                  {dateStr} · Guía: {order.trackingCode}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-bold text-[#141619] tabular-nums">
                                  S/ {order.totalSoles.toFixed(2)}
                                </p>
                                <p className="text-[11px] font-semibold text-[#C25A0A] tabular-nums">
                                  +{order.pointsEarned} pts
                                </p>
                              </div>
                            </div>

                            {/* Order Items */}
                            <ul className="text-xs text-[#4B5563] space-y-1 border-t border-slate-100 pt-3">
                              {order.itemLines.map((line, i) => (
                                <li key={i} className="truncate">
                                  {line}
                                </li>
                              ))}
                            </ul>

                            {/* 4-step Shipment Tracking Stepper */}
                            <div className="pt-2">
                              <div className="grid grid-cols-4 gap-1.5">
                                {TRACKING_STEPS.map((step, idx) => {
                                  const reached = idx <= currentStepIdx;
                                  return (
                                    <div key={step.id} className="space-y-1.5">
                                      <div
                                        className={`h-1.5 rounded-full transition-colors ${
                                          reached ? 'bg-[#C25A0A]' : 'bg-slate-200'
                                        }`}
                                      />
                                      <p
                                        className={`text-[10px] font-medium truncate ${
                                          reached ? 'text-[#141619]' : 'text-slate-400'
                                        }`}
                                      >
                                        {step.label}
                                      </p>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Actions: Advance/Confirm Tracking or Contact Support */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                              <p className="text-[11px] text-[#6B7280] truncate max-w-[230px]">
                                Entrega: {order.customerAddress}
                              </p>
                              <div className="flex items-center gap-2">
                                {nextStatus && (
                                  <button
                                    type="button"
                                    disabled={updatingOrderId === order.orderId}
                                    onClick={() => void handleAdvanceTracking(order)}
                                    className="px-3 py-1.5 rounded-lg bg-[#F4F5F7] hover:bg-slate-200 text-[#141619] text-[11px] font-semibold transition-colors cursor-pointer"
                                  >
                                    {updatingOrderId === order.orderId
                                      ? 'Actualizando...'
                                      : nextStatus === 'entregado'
                                        ? 'Confirmar entrega'
                                        : 'Avanzar envío'}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSupportOrderId(order.orderId);
                                    setSupportCategory('pedido');
                                    setActiveTab('support');
                                  }}
                                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#C25A0A] text-[#141619] text-[11px] font-medium transition-colors cursor-pointer"
                                >
                                  Reportar problema
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Loyalty Points Record */}
              {activeTab === 'points' && (
                <div className="space-y-4">
                  <div className="border border-slate-200 rounded-2xl p-4 bg-[#F7F8FA]">
                    <p className="text-xs font-semibold text-[#141619]">
                      Regla de acumulación
                    </p>
                    <p className="text-xs text-[#4B5563] mt-1">
                      Cada compra otorga <strong className="text-[#C25A0A]">1 punto por cada S/ 3.00</strong> del total pagado. Tu historial se actualiza automáticamente al confirmar cada pedido.
                    </p>
                  </div>

                  {orders.length === 0 ? (
                    <p className="text-xs text-[#6B7280] py-6 text-center">
                      Aún no tienes movimientos de puntos registrados.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                      {orders.map((order) => (
                        <div
                          key={order.orderId}
                          className="px-4 py-3.5 flex items-center justify-between gap-3 bg-white"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#141619]">
                              Compra #{order.orderId}
                            </p>
                            <p className="text-[11px] text-[#6B7280] tabular-nums">
                              Monto: S/ {order.totalSoles.toFixed(2)}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#C25A0A] tabular-nums">
                            +{order.pointsEarned} pts
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Support Contact */}
              {activeTab === 'support' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleSupportSubmit}
                    className="border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 bg-[#F7F8FA]"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-[#141619]">
                        Contactar a Soporte Gidy
                      </h3>
                      <p className="text-xs text-[#4B5563] mt-0.5">
                        Cuéntanos si tienes algún problema con tu envío, producto o puntos.
                      </p>
                    </div>

                    {supportSuccess && (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{supportSuccess}</span>
                      </div>
                    )}

                    {supportError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                        {supportError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#141619] mb-1">
                          Categoría
                        </label>
                        <select
                          value={supportCategory}
                          onChange={(e) =>
                            setSupportCategory(e.target.value as SupportCategory)
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A]"
                        >
                          <option value="pedido">Seguimiento / Pedido</option>
                          <option value="envio">Problema con el envío</option>
                          <option value="producto">Calidad o talla de producto</option>
                          <option value="puntos">Récord de puntos</option>
                          <option value="otro">Otro asunto</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#141619] mb-1">
                          Pedido relacionado (opcional)
                        </label>
                        <select
                          value={supportOrderId}
                          onChange={(e) => setSupportOrderId(e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A]"
                        >
                          <option value="">Consulta general</option>
                          {orders.map((o) => (
                            <option key={o.orderId} value={o.orderId}>
                              #{o.orderId} · S/ {o.totalSoles.toFixed(2)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#141619] mb-1">
                        Asunto
                      </label>
                      <input
                        required
                        minLength={3}
                        maxLength={120}
                        type="text"
                        value={supportSubject}
                        onChange={(e) => setSupportSubject(e.target.value)}
                        placeholder="Ej. Demora en entrega o cambio de talla"
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#141619] mb-1">
                        Detalle del problema
                      </label>
                      <textarea
                        required
                        minLength={5}
                        maxLength={1000}
                        rows={3}
                        value={supportMessage}
                        onChange={(e) => setSupportMessage(e.target.value)}
                        placeholder="Describe brevemente lo sucedido para ayudarte lo antes posible..."
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#C25A0A] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={supportSubmitting}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#C25A0A] hover:bg-[#A44906] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {supportSubmitting ? 'Enviando...' : 'Enviar consulta a soporte'}
                    </button>
                  </form>

                  {/* Submitted Support Tickets */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6B7280]">
                      Tus solicitudes anteriores
                    </h4>
                    {tickets.length === 0 ? (
                      <p className="text-xs text-[#6B7280]">
                        No tienes tickets de soporte abiertos.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {tickets.map((t) => (
                          <div
                            key={t.ticketId}
                            className="border border-slate-200 rounded-xl p-4 bg-white space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-xs font-semibold text-[#141619]">
                                  {t.subject}
                                </p>
                                <p className="text-[11px] text-[#6B7280]">
                                  {t.ticketId} · {t.category}
                                  {t.orderId ? ` · Pedido #${t.orderId}` : ''}
                                </p>
                              </div>
                              <span
                                className={`text-[11px] font-semibold ${
                                  t.status === 'resuelto'
                                    ? 'text-emerald-700'
                                    : 'text-[#C25A0A]'
                                }`}
                              >
                                {t.status === 'resuelto' ? 'Resuelto' : 'Abierto'}
                              </span>
                            </div>
                            <p className="text-xs text-[#4B5563] leading-relaxed">
                              {t.message}
                            </p>
                            {t.status !== 'resuelto' && (
                              <button
                                type="button"
                                onClick={() => void handleResolveTicket(t.ticketId)}
                                className="text-[11px] font-semibold text-[#141619] hover:text-[#C25A0A] cursor-pointer"
                              >
                                Marcar como resuelto
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
