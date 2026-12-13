import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  X,
  Minus,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  Award,
} from 'lucide-react';
import { PetProduct } from '../data/products';
import {
  calculatePointsFromSoles,
  createCustomerOrder,
} from '../services/storeAccountService';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  key: string;
  product: PetProduct;
  variantName: string;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  user: User | null;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onOrderSaved: () => Promise<void>;
  onOpenAccount: () => void;
}

const FREE_SHIPPING_THRESHOLD = 120;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  user,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderSaved,
  onOpenAccount,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPostal, setCustomerPostal] = useState('');
  const [orderId, setOrderId] = useState('');
  const [trackingCode, setTrackingCode] = useState('');
  const [orderTotal, setOrderTotal] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [savedToAccount, setSavedToAccount] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    if (user?.displayName && !customerName) {
      setCustomerName(user.displayName);
    }
  }, [user, customerName]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && items.length > 0 && step === 'confirmed') {
      setStep('cart');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
  const total = subtotal + shippingCost;
  const pointsPreview = calculatePointsFromSoles(total);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    setSubmitting(true);

    const generatedId = `GD-${Date.now().toString(36).toUpperCase()}`;

    try {
      if (user) {
        const itemLines = items.map(
          (i) =>
            `${i.quantity}× ${i.product.name} (${i.variantName} · ${i.size}) — S/ ${(
              i.product.price * i.quantity
            ).toFixed(2)}`
        );

        const result = await createCustomerOrder({
          user,
          orderId: generatedId,
          customerName,
          customerPhone,
          customerAddress,
          customerPostal,
          itemLines,
          subtotalSoles: subtotal,
          shippingSoles: shippingCost,
          totalSoles: total,
        });

        setTrackingCode(result.trackingCode);
        setEarnedPoints(result.pointsEarned);
        setSavedToAccount(true);
        await onOrderSaved();
      } else {
        setTrackingCode(`GD-TRK-${Math.floor(100000 + Math.random() * 899999)}`);
        setEarnedPoints(pointsPreview);
        setSavedToAccount(false);
      }

      setOrderId(generatedId);
      setOrderTotal(total);
      onClearCart();
      setStep('confirmed');
    } catch {
      setCheckoutError('No se pudo registrar el pedido. Intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col justify-between"
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#111827]">
              {step === 'cart' && 'Tu carrito'}
              {step === 'checkout' && 'Datos de envío'}
              {step === 'confirmed' && 'Pedido confirmado'}
            </h2>
            {step === 'cart' && (
              <p className="text-xs text-slate-500 tabular-nums">
                {items.reduce((acc, i) => acc + i.quantity, 0)} artículos seleccionados
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Pedido #{orderId} Confirmado
              </p>
              <h3 className="font-display text-2xl font-bold text-[#111827]">
                Preparando tu envío
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xs mx-auto">
                Gracias, {customerName || 'cliente'}. Registramos tu compra por{' '}
                <span className="font-semibold text-[#111827] tabular-nums">
                  S/ {orderTotal.toFixed(2)}
                </span>{' '}
                con guía <span className="font-semibold">{trackingCode}</span> a {customerAddress}.
              </p>

              <div className="mx-auto max-w-xs rounded-xl bg-[#141619] text-white p-4 text-left space-y-1">
                <p className="text-[11px] text-white/65">Puntos Gidy (1 pt / S/ 3)</p>
                <p className="text-base font-bold text-[#F59E0B] tabular-nums">
                  +{earnedPoints} puntos {savedToAccount ? 'acreditados' : 'calculados'}
                </p>
              </div>

              <div className="pt-2 flex flex-col gap-2 max-w-xs mx-auto">
                {savedToAccount ? (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      onClose();
                      onOpenAccount();
                    }}
                    className="w-full px-5 py-2.5 rounded-lg bg-[#C25A0A] text-white text-xs font-semibold cursor-pointer hover:bg-[#A44906] transition-colors"
                  >
                    Ver seguimiento y puntos
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      onClose();
                      onOpenAccount();
                    }}
                    className="w-full px-5 py-2.5 rounded-lg bg-[#C25A0A] text-white text-xs font-semibold cursor-pointer hover:bg-[#A44906] transition-colors"
                  >
                    Iniciar sesión para acumular puntos
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setStep('cart');
                    onClose();
                  }}
                  className="w-full px-5 py-2.5 rounded-lg border border-slate-200 text-[#141619] text-xs font-semibold cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  Seguir explorando
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900">
                Tu carrito está vacío
              </p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Explora nuestra colección de juguetes, descanso, paseo y alimentación para perros.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-lg bg-[#111827] text-white text-xs font-semibold cursor-pointer hover:bg-[#111111] transition-colors"
              >
                Ver colección
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-6">
              {/* Free Shipping Meter */}
              <div className="p-4 rounded-xl bg-[#F4F6FA] border border-slate-200/70">
                <p className="text-xs font-medium text-slate-700 mb-2">
                  {remainingForFreeShipping === 0 ? (
                    'Envío gratuito asegurado desbloqueado.'
                  ) : (
                    <>
                      Te faltan{' '}
                      <span className="font-semibold text-[#C25A0A] tabular-nums">
                        S/ {remainingForFreeShipping.toFixed(2)}
                      </span>{' '}
                      para envío gratuito.
                    </>
                  )}
                </p>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C25A0A] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Itemized Cart List */}
              <div className="divide-y divide-slate-100">
                {items.map((item) => {
                  const matchedVariant = item.product.variants.find(
                    (v) => v.name === item.variantName
                  );
                  return (
                    <div key={item.key} className="py-4 flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EEF2F7] shrink-0">
                        <ProductVisual
                          product={item.product}
                          variantHex={matchedVariant?.hex}
                          compact
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#111827] truncate">
                              {item.product.name}
                            </h3>
                            <span className="text-sm font-semibold text-[#111827] tabular-nums shrink-0">
                              S/ {(item.product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 truncate">
                            {item.variantName} · {item.size}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-slate-200 rounded-md">
                            <button
                              type="button"
                              aria-label="Reducir cantidad"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Aumentar cantidad"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Eliminar ${item.product.name}`}
                            className="text-slate-400 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Completa tus datos de entrega. Envíos en 24 horas con seguimiento en vivo.
              </p>

              {!user && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-2">
                  <span>Inicia sesión antes para guardar este pedido y sumar +{pointsPreview} pts.</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAccount();
                    }}
                    className="font-semibold underline shrink-0 cursor-pointer"
                  >
                    Ingresar
                  </button>
                </div>
              )}

              {checkoutError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {checkoutError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Nombre completo
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Sofía Herrera"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Teléfono de contacto
                </label>
                <input
                  required
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+51 999 000 000"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Dirección de entrega
                </label>
                <input
                  required
                  type="text"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Av., calle, número, dpto."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Ciudad / Distrito
                </label>
                <input
                  required
                  type="text"
                  value={customerPostal}
                  onChange={(e) => setCustomerPostal(e.target.value)}
                  placeholder="Ej. Miraflores · Lima"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#111111]"
                />
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-slate-200 bg-[#F8FAFC] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="tabular-nums">S/ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Envío asegurado</span>
                <span className="tabular-nums">
                  {shippingCost === 0 ? 'Gratis' : `S/ ${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#C25A0A] font-medium">
                <span className="inline-flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Puntos por esta compra (1 pt / S/ 3)</span>
                </span>
                <span className="tabular-nums font-semibold">+{pointsPreview} pts</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-semibold text-[#111827] text-base">
                <span>Total</span>
                <span className="tabular-nums">S/ {total.toFixed(2)}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 px-5 rounded-lg bg-[#C25A0A] text-white text-sm font-semibold hover:bg-[#A44906] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Finalizar pedido</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Volver
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="flex-1 py-3 px-5 rounded-lg bg-[#C25A0A] text-white text-sm font-semibold hover:bg-[#A44906] disabled:opacity-60 transition-colors cursor-pointer tabular-nums"
                >
                  {submitting ? 'Confirmando...' : `Confirmar · S/ ${total.toFixed(2)}`}
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
