/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import {
  CustomerProfile,
  ensureUserProfile,
  fetchUserProfile,
} from './services/storeAccountService';
import { PetProduct } from './data/products';
import { OrvanteHero } from './components/OrvanteHero';
import { ManifestoSection } from './components/ManifestoSection';
import { TrustPanelSection } from './components/TrustPanelSection';
import { CatalogPage } from './components/CatalogPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { AccountModal } from './components/AccountModal';
import { ErrorBoundary } from './components/ErrorBoundary';

const CART_STORAGE_KEY = 'aura_pets_cart_v1';

type PageView = 'home' | 'catalog';

function getPageFromHash(): PageView {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#catalogo' ? 'catalog' : 'home';
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore invalid local storage state
    }
    return [];
  });

  const [currentPage, setCurrentPage] = useState<PageView>(getPageFromHash);
  const [selectedDetail, setSelectedDetail] = useState<{
    product: PetProduct;
    variantIdx: number;
  } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | null>(null);

  const isRecMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('rec') === '1';

  const refreshProfile = useCallback(async (targetUser?: User | null) => {
    const activeUser = targetUser ?? auth.currentUser;
    if (!activeUser) {
      setCustomerProfile(null);
      return;
    }
    try {
      const existing = await fetchUserProfile(activeUser.uid);
      if (existing) {
        setCustomerProfile(existing);
      } else {
        const created = await ensureUserProfile(activeUser);
        setCustomerProfile(created);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setCurrentUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        void refreshProfile(firebaseUser);
      } else {
        setCustomerProfile(null);
      }
    });
    return () => unsubscribe();
  }, [refreshProfile]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const navigateToCatalog = useCallback(() => {
    if (window.location.hash !== '#catalogo') {
      window.location.hash = '#catalogo';
    }
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToHome = useCallback(() => {
    if (window.location.hash === '#catalogo') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: PetProduct,
    variantName: string,
    size: string,
    quantity = 1
  ) => {
    const key = `${product.id}__${variantName}__${size}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { key, product, variantName, size, quantity }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white text-[#141619] overflow-x-clip">
        {currentPage === 'catalog' ? (
          <CatalogPage
            cartCount={totalCount}
            onNavigateHome={navigateToHome}
            onSelectProduct={(product, variantIdx = 0) =>
              setSelectedDetail({ product, variantIdx })
            }
            onAddToCart={(product, variantName, size) =>
              handleAddToCart(product, variantName, size, 1)
            }
            onOpenCart={() => setCartOpen(true)}
          />
        ) : (
          <main>
            <OrvanteHero
              cartCount={totalCount}
              isSignedIn={Boolean(currentUser)}
              isRecMode={isRecMode}
              prefersReducedMotion={prefersReducedMotion}
              onOpenCatalog={navigateToCatalog}
              onOpenCart={() => setCartOpen(true)}
              onOpenAccount={() => setAccountOpen(true)}
              onSelectProduct={(product) =>
                setSelectedDetail({ product, variantIdx: 0 })
              }
            />

            <ManifestoSection
              isRecMode={isRecMode}
              prefersReducedMotion={prefersReducedMotion}
            />

            <TrustPanelSection
              isRecMode={isRecMode}
              prefersReducedMotion={prefersReducedMotion}
              onOpenCatalog={navigateToCatalog}
              onSelectProduct={(product) =>
                setSelectedDetail({ product, variantIdx: 0 })
              }
            />
          </main>
        )}

        <ProductDetailModal
          product={selectedDetail?.product ?? null}
          initialVariantIndex={selectedDetail?.variantIdx ?? 0}
          onClose={() => setSelectedDetail(null)}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          user={currentUser}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onOrderSaved={async () => {
            await refreshProfile();
          }}
          onOpenAccount={() => setAccountOpen(true)}
        />

        <AccountModal
          open={accountOpen}
          user={currentUser}
          authReady={authReady}
          profile={customerProfile}
          onProfileRefresh={async () => {
            await refreshProfile();
          }}
          onClose={() => setAccountOpen(false)}
          onNavigateCatalog={navigateToCatalog}
        />
      </div>
    </ErrorBoundary>
  );
}
