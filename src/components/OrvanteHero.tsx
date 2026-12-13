import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, ShoppingBag, User, X } from 'lucide-react';
import { HERO_DOGS, HeroDog, PET_PRODUCTS, PetProduct } from '../data/products';

const DogBoneIsotype: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 36 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M10.5 6.2H25.5C26.2 4.1 28.4 3 30.2 3.8C31.8 4.5 32.3 6.5 31 7.8C30.8 8 30.8 8 31 8.2C32.3 9.5 31.8 11.5 30.2 12.2C28.4 13 26.2 11.9 25.5 9.8H10.5C9.8 11.9 7.6 13 5.8 12.2C4.2 11.5 3.7 9.5 5 8.2C5.2 8 5.2 8 5 7.8C3.7 6.5 4.2 4.5 5.8 3.8C7.6 3 9.8 4.1 10.5 6.2Z" />
  </svg>
);

interface OrvanteHeroProps {
  cartCount: number;
  isSignedIn: boolean;
  isRecMode: boolean;
  prefersReducedMotion: boolean;
  onOpenCatalog: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onSelectProduct: (product: PetProduct) => void;
}

const NAV_ITEMS = [
  { id: 'catalogo', label: 'Catálogo', action: 'catalog' as const },
  { id: 'manifiesto', label: 'Manifiesto', action: 'manifesto' as const },
  { id: 'resenas', label: 'Comunidad', action: 'trust' as const },
  { id: 'tienda', label: 'Tienda', action: 'cart' as const },
];

export const OrvanteHero: React.FC<OrvanteHeroProps> = ({
  cartCount,
  isSignedIn,
  prefersReducedMotion,
  onOpenCatalog,
  onOpenCart,
  onOpenAccount,
  onSelectProduct,
}) => {
  const [selectedDogId, setSelectedDogId] = useState<HeroDog['id']>('coco');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PET_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.action === 'catalog') {
      onOpenCatalog();
    } else if (item.action === 'manifesto') {
      document.getElementById('manifiesto')?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action === 'trust') {
      document.getElementById('comunidad')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenCart();
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      onSelectProduct(searchResults[0]);
      setSearchFocused(false);
    }
  };

  const revealStyle = (order: number) =>
    prefersReducedMotion
      ? {}
      : {
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(14px)',
          transition: `opacity 680ms cubic-bezier(0.16, 1, 0.3, 1) ${order * 55}ms, transform 680ms cubic-bezier(0.16, 1, 0.3, 1) ${order * 55}ms`,
        };

  return (
    <section
      id="inicio"
      className="hero-artboard flex flex-col justify-between px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6 pb-8"
    >
      {/* Top Floating Apple Liquid Glass Bar — Persists Across All Landing Sections */}
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-8 lg:px-12 pointer-events-none">
        <div
          style={revealStyle(0)}
          className="pointer-events-auto w-full max-w-[1360px] mx-auto liquid-glass-bar rounded-full px-4 sm:px-6 h-14 sm:h-16 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5 text-[#141619]"
        >
          {/* Left: Nav Links */}
          <nav
            aria-label="Navegación principal"
            className="relative z-10 hidden md:flex items-center gap-5 lg:gap-6 text-xs lg:text-[13px] font-medium text-[#141619]/75"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className="hover:text-[#141619] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Center: Brand Wordmark */}
          <div className="relative z-10 flex items-center md:justify-center">
            <a
              href="#inicio"
              className="hero-bar-label hero-bar-label-lg text-[#141619] whitespace-nowrap shrink-0"
            >
              Gidy
            </a>
          </div>

          {/* Right: Product Search Pill + Cart Icon + Person Icon Only */}
          <div className="relative z-10 flex items-center justify-end gap-2 sm:gap-2.5">
            {/* Search Product Input */}
            <div ref={searchWrapRef} className="relative">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center liquid-glass-control liquid-glass-search text-[#141619] rounded-full h-9 sm:h-10 px-3 sm:px-3.5 w-[150px] sm:w-[220px] lg:w-[250px] focus-within:ring-2 focus-within:ring-[#C25A0A] transition-all"
              >
                <Search className="w-3.5 h-3.5 text-[#6B7280] shrink-0 mr-2" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Buscar producto..."
                  aria-label="Buscar producto"
                  className="w-full bg-transparent text-xs text-[#141619] placeholder:text-[#6B7280] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Limpiar búsqueda"
                    onClick={() => setSearchQuery('')}
                    className="ml-1 text-[#6B7280] hover:text-[#141619] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </form>

              {/* Search Dropdown Results */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white text-[#141619] border border-slate-200 shadow-2xl overflow-hidden z-50">
                  {searchResults.length === 0 ? (
                    <p className="px-4 py-3 text-xs text-[#6B7280]">
                      No encontramos productos para &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                      {searchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectProduct(item);
                            setSearchFocused(false);
                          }}
                          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-[#F5F6F8] transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#141619] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#6B7280] truncate">
                              {item.category} · {item.material}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#C25A0A] tabular-nums shrink-0">
                            S/ {item.price}.00
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cart Icon Button */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir carrito (${cartCount})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full liquid-glass-control liquid-glass-btn text-[#141619] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C25A0A] text-[10px] font-bold text-white flex items-center justify-center tabular-nums ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Login / Profile Button — Person Icon ONLY */}
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label={isSignedIn ? 'Mi cuenta, pedidos y puntos' : 'Iniciar sesión'}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full liquid-glass-control liquid-glass-btn text-[#141619] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <User className="w-4 h-4" />
              {isSignedIn && (
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C25A0A] ring-2 ring-white"
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* In-Flow Spacer Preserving Exact Hero Top Offset Under Fixed Liquid Glass Bar */}
      <div aria-hidden="true" className="h-14 sm:h-16 w-full shrink-0" />

      {/* Mobile Quick Links (Page 1 In-Flow Only) */}
      <div className="md:hidden mt-2.5 flex items-center justify-center gap-4 text-xs font-medium text-[#4B5563]">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNavClick(item)}
            className="hover:text-[#C25A0A] transition-colors cursor-pointer whitespace-nowrap"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Split Editorial Layout: Left Brand & Pet Care Copy, Right Dog Studio Portrait */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 pt-8 lg:pt-4">
        {/* Left Column: Brand & Pet Care Text + Primary CTA */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pr-8">
          <div style={revealStyle(1)}>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C25A0A] mb-3">
              Gidy
            </p>
            <h1 className="hero-title-display text-balance">
              <span className="block overflow-hidden">
                <span
                  className="block"
                  style={
                    prefersReducedMotion
                      ? {}
                      : {
                          transform: loaded ? 'translateY(0)' : 'translateY(105%)',
                          transition: 'transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 0ms',
                        }
                  }
                >
                  Diseño que
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="block"
                  style={
                    prefersReducedMotion
                      ? {}
                      : {
                          transform: loaded ? 'translateY(0)' : 'translateY(105%)',
                          transition: 'transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 90ms',
                        }
                  }
                >
                  <em className="italic font-medium text-[#C25A0A] not-italic md:italic">
                    cuida
                  </em>{' '}
                  a tu perro
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="block"
                  style={
                    prefersReducedMotion
                      ? {}
                      : {
                          transform: loaded ? 'translateY(0)' : 'translateY(105%)',
                          transition: 'transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
                        }
                  }
                >
                  cada día
                </span>
              </span>
            </h1>
          </div>

          <p
            style={revealStyle(3)}
            className="text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-md"
          >
            Piezas minimalistas pensadas para el descanso, alimentación, juego y paseo de tu mascota. Materiales nobles y cero plásticos descartables.
          </p>

          <div
            style={revealStyle(4)}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            {/* Primary Amber CTA with Minimalist Dog Bone Isotype Hover */}
            <button
              type="button"
              onClick={onOpenCatalog}
              className="group relative inline-flex items-center justify-center px-7 h-12 rounded-full bg-[#C25A0A] hover:bg-[#A44906] text-white text-sm font-semibold hover:-translate-y-px transition-all duration-150 shadow-[0_10px_24px_-6px_rgba(194,90,10,0.45)] cursor-pointer whitespace-nowrap overflow-hidden"
            >
              <span className="inline-flex items-center justify-center gap-2 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:scale-75">
                <span>Explorar Catálogo</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 scale-75 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100">
                <DogBoneIsotype className="w-7 h-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="group relative inline-flex items-center justify-center px-6 h-12 rounded-full border border-slate-200 hover:border-[#141619] text-[#141619] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap overflow-hidden"
            >
              <span className="inline-flex items-center justify-center gap-2 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-0 group-hover:scale-75">
                <span className="tabular-nums">
                  {cartCount > 0 ? `Carrito (${cartCount})` : 'Tienda'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 scale-75 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 text-[#C25A0A]">
                <DogBoneIsotype className="w-7 h-3.5" />
              </span>
            </button>
          </div>

          {/* Quiet Trust Line */}
          <div
            style={revealStyle(5)}
            className="pt-4 border-t border-slate-200/80 max-w-md flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#6B7280]"
          >
            <span className="tabular-nums">1500+ Hogares con perros</span>
            <span aria-hidden="true">·</span>
            <span>Envíos en 24 h</span>
            <span aria-hidden="true">·</span>
            <span>Calidad Premium</span>
          </div>
        </div>

        {/* Right Column: Fixed-Position Dog Studio Portrait + Breed Switcher + Glass Drop Card */}
        <div className="lg:col-span-6 relative h-[460px] sm:h-[560px] lg:h-[calc(100vh-128px)] min-h-[440px] flex items-end justify-center">
          {/* Fixed container on scroll for all 3 dogs */}
          <div
            className="relative w-full h-full flex items-end justify-center"
            style={
              prefersReducedMotion
                ? {}
                : {
                    opacity: loaded ? 1 : 0,
                    filter: loaded ? 'blur(0px)' : 'blur(10px)',
                    transform: loaded ? 'translate3d(0, 0, 0)' : 'translate3d(0, 36px, 0)',
                    transition:
                      'opacity 1200ms cubic-bezier(0.16, 1, 0.3, 1), filter 1200ms cubic-bezier(0.16, 1, 0.3, 1), transform 1200ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }
            }
          >
            {/* Unified studio shadow behind all 3 dogs */}
            <div aria-hidden="true" className="hero-studio-shadow" />

            {HERO_DOGS.map((dog) => {
              const isActive = dog.id === selectedDogId;
              return (
                <img
                  key={dog.id}
                  src={dog.image}
                  alt={`${dog.name} — ${dog.breed}`}
                  referrerPolicy="no-referrer"
                  className="hero-photo-img absolute inset-0 transition-opacity duration-300 ease-out"
                  style={{ opacity: isActive ? 1 : 0 }}
                />
              );
            })}

            {/* Floating Interactive Dog Names in the Air */}
            <div
              role="tablist"
              aria-label="Seleccionar raza de perro"
              className="pointer-events-auto absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center gap-6 text-xs tracking-[0.14em] uppercase"
            >
              {HERO_DOGS.map((dog, idx) => {
                const active = dog.id === selectedDogId;
                return (
                  <React.Fragment key={dog.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedDogId(dog.id)}
                      className={`py-1 transition-all duration-150 cursor-pointer whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] ${
                        active
                          ? 'text-[#F59E0B] font-bold underline underline-offset-4 decoration-[#F59E0B] decoration-2'
                          : 'text-white/95 font-semibold hover:text-white'
                      }`}
                    >
                      {dog.name}
                    </button>
                    {idx < HERO_DOGS.length - 1 && (
                      <span aria-hidden="true" className="text-white/60 select-none">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
