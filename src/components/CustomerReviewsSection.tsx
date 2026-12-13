import React, { useMemo } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { PET_PRODUCTS, PetProduct } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductReview {
  id: string;
  author: string;
  rating: number;
  productId: string;
  comment: string;
}

interface CustomerReviewsSectionProps {
  onSelectProduct: (product: PetProduct) => void;
}

const PRODUCT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    author: 'Camila R.',
    rating: 5,
    productId: 'cama-arquitectonica-lino',
    comment:
      'El lino belga resiste todo, se integra a la sala y conserva su soporte firme tras lavarla.',
  },
  {
    id: 'rev-2',
    author: 'Mateo P.',
    rating: 5,
    productId: 'comedero-elevado-aura',
    comment:
      'Mejoró la postura de Coco al comer y la base antideslizante no se mueve del piso.',
  },
  {
    id: 'rev-3',
    author: 'Valeria M.',
    rating: 5,
    productId: 'arnes-ergonomico-yfit',
    comment:
      'Cero rozaduras en el pecho y herrajes sólidos incluso cuando Serper tira en el parque.',
  },
  {
    id: 'rev-4',
    author: 'Diego S.',
    rating: 5,
    productId: 'fuente-termal-minimal',
    comment:
      'Totalmente silenciosa de noche y mantiene el agua limpia y fresca todo el día.',
  },
  {
    id: 'rev-5',
    author: 'Lucía F.',
    rating: 5,
    productId: 'pelota-geometrica-premio',
    comment:
      'Silicona sin olor químico que resiste mordidas fuertes sin romperse.',
  },
  {
    id: 'rev-6',
    author: 'Sebastián Q.',
    rating: 5,
    productId: 'collar-biothane-agua',
    comment:
      'Impermeable de verdad; queda impecable con solo pasar un paño húmedo.',
  },
];

const SATISFACTION_METRICS = [
  { value: '4.9 / 5', label: 'Calificación promedio' },
  { value: '98%', label: 'Recomiendan Gidy' },
  { value: '1,540+', label: 'Reseñas verificadas' },
  { value: '100%', label: 'Materiales nobles' },
];

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  onSelectProduct,
}) => {
  const productMap = useMemo(() => {
    const map = new Map<string, PetProduct>();
    PET_PRODUCTS.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 min-h-[calc(100vh-110px)] flex flex-col justify-center">
      {/* Minimalist Section Header */}
      <div className="pb-6 border-b border-slate-200/80">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C25A0A]">
          Comentarios
        </p>
        <h3 className="font-inter-tight text-2xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.028em] text-[#141619] mt-2 leading-[1.1]">
          Lo que dicen quienes usan nuestros productos
        </h3>
      </div>

      {/* Compact Satisfaction Metrics Strip */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border border-slate-200/90 rounded-2xl bg-[#F7F8FA] divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 overflow-hidden">
        {SATISFACTION_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className="px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3"
          >
            <div>
              <p className="font-archivo text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#141619] tabular-nums">
                {metric.value}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">{metric.label}</p>
            </div>
            {idx === 0 && (
              <div className="flex items-center gap-0.5 text-[#C25A0A]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Minimalist Product Reviews Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PRODUCT_REVIEWS.map((review) => {
          const product = productMap.get(review.productId) ?? PET_PRODUCTS[0];
          return (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 hover:border-slate-300 hover:shadow-[0_18px_36px_-18px_rgba(20,22,25,0.1)] transition-all duration-200"
            >
              <div>
                {/* Minimalist Top Row: Stars + Gold "Compra verificada" */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#C25A0A]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= review.rating ? 'fill-current' : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#C48A1A]">
                    Compra verificada
                  </span>
                </div>

                {/* Concise Opinion */}
                <p className="mt-5 text-[15px] text-[#141619]/85 leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Minimalist Author + Product Link */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="flex items-center gap-3 min-w-0 text-left group cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-lg overflow-hidden bg-[#F5F6F8] border border-slate-200/70 shrink-0">
                    <ProductVisual product={product} compact />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#141619] truncate group-hover:text-[#C25A0A] transition-colors">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-[#6B7280] truncate">
                      {review.author}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`Ver ${product.name}`}
                  className="w-7 h-7 rounded-full border border-slate-200 hover:border-[#C25A0A] hover:bg-[#C25A0A] hover:text-white text-[#6B7280] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
