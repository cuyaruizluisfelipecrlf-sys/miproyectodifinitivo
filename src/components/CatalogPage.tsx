import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ShoppingBag } from 'lucide-react';
import {
  CATALOG_SECTIONS,
  CatalogSectionId,
  PET_PRODUCTS,
  PetProduct,
  ProductCategory,
} from '../data/products';
import { ProductVisual } from './ProductVisual';

interface CatalogPageProps {
  cartCount: number;
  onNavigateHome: () => void;
  onSelectProduct: (product: PetProduct, variantIdx?: number) => void;
  onAddToCart: (product: PetProduct, variantName: string, size: string) => void;
  onOpenCart: () => void;
}

const FILTER_TABS: ProductCategory[] = [
  'Todos',
  'Juguetes',
  'Descanso',
  'Paseo',
  'Alimentación',
];

export const CatalogPage: React.FC<CatalogPageProps> = ({
  cartCount,
  onNavigateHome,
  onSelectProduct,
  onAddToCart,
  onOpenCart,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('Todos');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});

  const getSelectedVariantIdx = (productId: string) => selectedVariants[productId] ?? 0;

  const handleSelectVariant = (
    e: React.MouseEvent,
    productId: string,
    variantIdx: number
  ) => {
    e.stopPropagation();
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantIdx }));
  };

  const visibleSections = useMemo(() => {
    const sectionsToShow =
      activeFilter === 'Todos'
        ? CATALOG_SECTIONS
        : CATALOG_SECTIONS.filter((sec) => sec.id === activeFilter);

    return sectionsToShow.map((section) => ({
      ...section,
      products: PET_PRODUCTS.filter((p) => p.category === section.id),
    }));
  }, [activeFilter]);

  const jumpToSection = (sectionId: CatalogSectionId) => {
    setActiveFilter('Todos');
    requestAnimationFrame(() => {
      document.getElementById(`sec-${sectionId.toLowerCase()}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#141619] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1326px] mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <button
              type="button"
              onClick={onNavigateHome}
              aria-label="Volver al inicio"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#141619] hover:text-[#C25A0A] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />
            <span className="font-archivo text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#141619] truncate">
              Gidy
            </span>
          </div>

          {/* Desktop Section Filters */}
          <nav
            aria-label="Secciones del catálogo"
            className="hidden md:flex items-center gap-1 bg-[#F4F5F7] border border-slate-200/80 rounded-full p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141619] text-white'
                      : 'text-[#4B5563] hover:text-[#141619]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C25A0A] hover:bg-[#A44906] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-[0_6px_16px_-6px_rgba(194,90,10,0.45)]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">Carrito ({cartCount})</span>
          </button>
        </div>

        {/* Mobile Section Filter Strip */}
        <div className="md:hidden border-t border-slate-100 px-5 py-2.5 flex items-center gap-2 overflow-x-auto">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#141619] text-white'
                    : 'bg-[#F4F5F7] text-[#4B5563]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </header>

      {/* Catalog Editorial Header */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="max-w-[1326px] mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#C25A0A] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C25A0A]" />
              <span>Colección Completa · Envíos en 24 h</span>
            </p>
            <h1 className="font-archivo text-4xl sm:text-6xl font-bold uppercase tracking-[-0.04em] leading-[0.9] text-[#141619]">
              Catálogo Canino
            </h1>
          </div>

          {/* Quick Jump Anchors */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6B7280]">
            {CATALOG_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className="inline-flex items-center gap-1.5 hover:text-[#C25A0A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="font-archivo text-[#C25A0A]">{sec.numeral}</span>
                <span className="text-[#141619]">{sec.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Four Dedicated Product Sections */}
      <main className="flex-1 max-w-[1326px] w-full mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-20">
        {visibleSections.map((section) => (
          <section
            key={section.id}
            id={`sec-${section.id.toLowerCase()}`}
            aria-labelledby={`heading-${section.id.toLowerCase()}`}
            className="scroll-mt-28"
          >
            {/* Section Title Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-8 border-b border-slate-200/80">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="font-archivo text-xs font-semibold tracking-[0.12em] text-[#C25A0A]">
                    {section.numeral}
                  </span>
                  <span className="text-xs text-slate-300" aria-hidden="true">
                    /
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                    Sección Canina
                  </span>
                </div>
                <h2
                  id={`heading-${section.id.toLowerCase()}`}
                  className="font-archivo text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#141619]"
                >
                  {section.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#4B5563] max-w-md">
                {section.subtitle}
              </p>
            </div>

            {/* Uniform 4:3 Product Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {section.products.map((product) => {
                const vIdx = getSelectedVariantIdx(product.id);
                const activeVariant = product.variants[vIdx] ?? product.variants[0];

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between bg-white border border-slate-200/90 rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-[0_18px_36px_-18px_rgba(20,22,25,0.12)] transition-all duration-200"
                  >
                    {/* Studio Image */}
                    <div
                      onClick={() => onSelectProduct(product, vIdx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProduct(product, vIdx);
                        }
                      }}
                      className="relative aspect-[4/3] bg-[#F5F6F8] overflow-hidden cursor-pointer"
                    >
                      <ProductVisual
                        product={product}
                        variantHex={activeVariant.hex}
                        className="group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />

                      {/* Subtle top-right quick inspect arrow */}
                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 top-3.5 w-8 h-8 rounded-full bg-white/90 text-[#141619] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-[#C25A0A] group-hover:text-white transition-all duration-200 shadow-sm"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Product Body */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        {/* Unboxed Category · Material Metadata */}
                        <p className="text-[11px] font-medium text-[#6B7280] mb-1.5">
                          {product.category} <span aria-hidden="true">·</span> {product.material}
                        </p>

                        {/* Name & Price */}
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            onClick={() => onSelectProduct(product, vIdx)}
                            className="text-lg font-semibold text-[#141619] leading-snug cursor-pointer hover:text-[#C25A0A] transition-colors"
                          >
                            {product.name}
                          </h3>
                          <span className="text-lg font-bold text-[#C25A0A] tabular-nums shrink-0">
                            S/ {product.price}.00
                          </span>
                        </div>

                        <p className="mt-1.5 text-xs text-[#4B5563] leading-relaxed">
                          {product.shortSpec}
                        </p>
                      </div>

                      {/* Color Variations + CTA */}
                      <div className="pt-4 border-t border-slate-100 space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            {product.variants.map((variant, idx) => {
                              const isSelected = idx === vIdx;
                              return (
                                <button
                                  key={variant.name}
                                  type="button"
                                  aria-label={`Color ${variant.name}`}
                                  aria-pressed={isSelected}
                                  title={variant.name}
                                  onClick={(e) => handleSelectVariant(e, product.id, idx)}
                                  className={`w-5 h-5 rounded-full transition-transform cursor-pointer ${
                                    isSelected
                                      ? 'ring-2 ring-offset-2 ring-[#C25A0A] scale-110'
                                      : 'ring-1 ring-slate-300 hover:scale-105'
                                  }`}
                                  style={{ backgroundColor: variant.hex }}
                                />
                              );
                            })}
                          </div>

                          <span className="text-[11px] font-medium text-[#4B5563] truncate">
                            {activeVariant.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onAddToCart(product, activeVariant.name, product.sizes[0])
                            }
                            className="flex-1 py-2.5 px-4 rounded-xl bg-[#141619] hover:bg-[#C25A0A] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Agregar al carrito
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectProduct(product, vIdx)}
                            className="py-2.5 px-3.5 rounded-xl border border-slate-200 hover:border-[#141619] text-[#141619] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Detalles
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-slate-200/80 bg-[#F7F8FA]">
        <div className="max-w-[1326px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280]">
            Gidy — Objetos arquitectónicos para el cuidado canino.
          </p>
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#141619] hover:text-[#C25A0A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a la portada</span>
          </button>
        </div>
      </footer>
    </div>
  );
};
