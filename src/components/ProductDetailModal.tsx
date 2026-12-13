import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { PetProduct } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: PetProduct | null;
  initialVariantIndex?: number;
  onClose: () => void;
  onAddToCart: (
    product: PetProduct,
    variantName: string,
    size: string,
    quantity: number
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialVariantIndex = 0,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(initialVariantIndex);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      const safeIdx =
        initialVariantIndex >= 0 && initialVariantIndex < product.variants.length
          ? initialVariantIndex
          : 0;
      setSelectedVariantIdx(safeIdx);
      setSelectedSize(product.sizes[0] ?? '');
      setQuantity(1);
    }
  }, [product, initialVariantIndex]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];

  const handleSubmit = () => {
    onAddToCart(product, activeVariant.name, selectedSize || product.sizes[0], quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de producto"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 border border-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Studio Preview */}
        <div className="md:col-span-6 bg-[#EEF2F7] flex items-center justify-center min-h-[280px] md:min-h-[460px]">
          <ProductVisual product={product} variantHex={activeVariant.hex} />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.material}</span>
            </div>

            <h2
              id="pdp-title"
              className="font-display text-2xl sm:text-3xl font-black text-[#111827] leading-tight"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-xl font-semibold text-[#C25A0A] tabular-nums">
              S/ {product.price}.00
              <span className="ml-2.5 text-xs font-medium text-slate-500">
                (+{Math.floor((product.price * quantity) / 3)} pts Gidy)
              </span>
            </p>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-900 mb-2.5">
                Acabado: <span className="font-normal text-slate-600">{activeVariant.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.variants.map((variant, idx) => (
                  <button
                    key={variant.name}
                    type="button"
                    aria-label={variant.name}
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                      idx === selectedVariantIdx
                        ? 'ring-2 ring-offset-2 ring-[#C25A0A] scale-105'
                        : 'ring-1 ring-slate-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: variant.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-900 mb-2">Talla / Capacidad</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111827] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Technical Specs */}
            <div className="mt-6 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <p>
                <span className="font-semibold text-slate-800">Dimensiones:</span>{' '}
                {product.dimensions}
              </p>
              <p>
                <span className="font-semibold text-slate-800">Cuidado:</span> {product.care}
              </p>
            </div>
          </div>

          {/* Quantity + Primary Buy CTA */}
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-slate-200 rounded-lg">
                <button
                  type="button"
                  aria-label="Disminuir cantidad"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 py-3 px-6 rounded-lg bg-[#C25A0A] text-white text-sm font-semibold hover:bg-[#A44906] transition-colors cursor-pointer tabular-nums"
              >
                Agregar al carrito · S/ {(product.price * quantity).toFixed(2)}
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                Envío gratis desde S/ 120
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                Garantía de 2 años
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
