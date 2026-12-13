import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PET_AVATARS, PetProduct, TRUST_PORTRAIT_IMAGE } from '../data/products';
import { CustomerReviewsSection } from './CustomerReviewsSection';

interface TrustPanelSectionProps {
  isRecMode: boolean;
  prefersReducedMotion: boolean;
  onOpenCatalog: () => void;
  onSelectProduct: (product: PetProduct) => void;
}

function useAnimatedCounter(
  target: number,
  durationMs: number,
  active: boolean,
  reducedMotion: boolean
) {
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, active, reducedMotion]);

  return value;
}

export const TrustPanelSection: React.FC<TrustPanelSectionProps> = ({
  isRecMode,
  prefersReducedMotion,
  onOpenCatalog,
  onSelectProduct,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(prefersReducedMotion);
  const [recLifted, setRecLifted] = useState(false);

  const householdCount = useAnimatedCounter(24, 1500, entered, prefersReducedMotion);
  const awardsCount = useAnimatedCounter(10, 1400, entered, prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setEntered(true);
      return;
    }

    if (isRecMode) {
      const t1 = window.setTimeout(() => setEntered(true), 3500);
      const t2 = window.setTimeout(() => setRecLifted(true), 5300);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const el = panelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isRecMode, prefersReducedMotion]);

  return (
    <section id="comunidad" className="trust-section scroll-mt-20">
      {/* Full Page 3: Product Reviews & Satisfaction Metrics */}
      <CustomerReviewsSection onSelectProduct={onSelectProduct} />

      {/* Section Below Reviews: Elegido por Cientos de Familias Caninas */}
      <div
        ref={panelRef}
        className="trust-panel mt-[calc(72*var(--u))] sm:mt-[calc(96*var(--u))] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-[calc(28*var(--u))] md:pl-[calc(52*var(--u))] md:pr-0"
      >
        {/* Left: Heading + Overlapping Frosted White Glass Tiles + Copy */}
        <div className="relative md:w-[calc(410*var(--u))] shrink-0 flex flex-col justify-between md:h-[calc(326*var(--u))]">
          <div className="relative">
            <h2 className="font-inter-tight text-[calc(38*var(--u))] md:text-[calc(55*var(--u))] font-medium leading-[1.03] tracking-[-0.03em] text-[#141619]">
              <span className="block">Elegido por</span>
              <span className="block">Cientos de</span>
              <span className="block">Familias</span>
              <span className="block">Caninas</span>
            </h2>

            {/* Frosted White Glass Icon Tile 1 */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center justify-center absolute right-[calc(16*var(--u))] top-[calc(-10*var(--u))] w-[calc(88*var(--u))] h-[calc(88*var(--u))] rounded-[calc(12*var(--u))] bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm text-[#C25A0A]"
            >
              <svg
                viewBox="0 0 32 32"
                className="w-[calc(30*var(--u))] h-[calc(30*var(--u))]"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <line x1="16" y1="4" x2="16" y2="28" />
                <line x1="5.6" y1="10" x2="26.4" y2="22" />
                <line x1="26.4" y1="10" x2="5.6" y2="22" />
              </svg>
            </div>

            {/* Frosted White Glass Icon Tile 2 */}
            <div
              aria-hidden="true"
              className="hidden md:flex items-center justify-center absolute left-[calc(190*var(--u))] bottom-[calc(-14*var(--u))] w-[calc(88*var(--u))] h-[calc(88*var(--u))] rounded-[calc(12*var(--u))] bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm text-[#141619]"
            >
              <div className="grid grid-cols-2 gap-[calc(8*var(--u))]">
                <span className="w-[calc(8*var(--u))] h-[calc(8*var(--u))] rounded-full bg-[#C25A0A]" />
                <span className="w-[calc(8*var(--u))] h-[calc(8*var(--u))] rounded-full bg-current" />
                <span className="w-[calc(8*var(--u))] h-[calc(8*var(--u))] rounded-full bg-current" />
                <span className="w-[calc(8*var(--u))] h-[calc(8*var(--u))] rounded-full bg-[#C25A0A]" />
              </div>
            </div>
          </div>

          <p className="mt-[calc(20*var(--u))] md:mt-0 text-[calc(14.5*var(--u))] leading-[1.48] text-[#4B5563] max-w-[calc(350*var(--u))]">
            Comederos cerámicos elevados, camas en lino belga, correas de cuero italiano y fuentes silenciosas pensadas para tu perro.
          </p>
        </div>

        {/* Right: Three 326u-tall Cards */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-[calc(16*var(--u))] shrink-0">
          {/* Card 1: Clean White Pet Avatars Card */}
          <div
            onClick={onOpenCatalog}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onOpenCatalog();
            }}
            className="trust-card w-full md:w-[calc(293*var(--u))] bg-white border border-slate-200/90 text-[#141619] p-[calc(22*var(--u))] flex flex-col justify-between cursor-pointer hover:shadow-[0_18px_36px_-14px_rgba(20,22,25,0.1)]"
          >
            <div className="grid grid-cols-4 gap-[calc(10*var(--u))]">
              {PET_AVATARS.map((avatar, idx) => (
                <div
                  key={avatar.src}
                  style={
                    prefersReducedMotion
                      ? {}
                      : {
                          opacity: entered ? 1 : 0,
                          transform: entered ? 'scale(1)' : 'scale(0.4)',
                          transition: `transform 480ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 65}ms, opacity 360ms ease ${idx * 65}ms`,
                        }
                  }
                  className="w-[calc(48*var(--u))] h-[calc(48*var(--u))] rounded-full overflow-hidden bg-[#ECEFF3] ring-1 ring-slate-200 mx-auto"
                >
                  <img
                    src={avatar.src}
                    alt={avatar.alt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      idx >= 5 ? 'object-[50%_25%] scale-125' : ''
                    }`}
                  />
                </div>
              ))}
              <div
                style={
                  prefersReducedMotion
                    ? {}
                    : {
                        opacity: entered ? 1 : 0,
                        transform: entered ? 'scale(1)' : 'scale(0.4)',
                        transition:
                          'transform 480ms cubic-bezier(0.16, 1, 0.3, 1) 455ms, opacity 360ms ease 455ms',
                      }
                }
                className="w-[calc(48*var(--u))] h-[calc(48*var(--u))] rounded-full bg-[#C25A0A] text-white flex items-center justify-center text-[calc(11*var(--u))] font-semibold tabular-nums mx-auto"
              >
                +2K
              </div>
            </div>

            <div className="mt-[calc(24*var(--u))] md:mt-0">
              <p className="font-archivo text-[calc(43*var(--u))] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#C25A0A]">
                {(householdCount / 10).toFixed(1)}K+
              </p>
              <p className="text-[calc(13.5*var(--u))] font-medium text-[#4B5563] mt-[calc(6*var(--u))]">
                Perros Felices en Casa
              </p>
            </div>
          </div>

          {/* Card 2: Awards & Store Entry (#141619 Charcoal Accent Card) */}
          <div
            onClick={onOpenCatalog}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onOpenCatalog();
            }}
            style={
              recLifted && !prefersReducedMotion
                ? { transform: 'translateY(calc(-6 * var(--u)))' }
                : undefined
            }
            className="trust-card w-full md:w-[calc(298*var(--u))] bg-[#141619] text-white p-[calc(22*var(--u))] flex flex-col justify-between cursor-pointer hover:shadow-[0_18px_36px_-14px_rgba(20,22,25,0.2)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-archivo text-[calc(38*var(--u))] font-bold leading-none tabular-nums text-[#F59E0B]">
                  {awardsCount}+
                </p>
                <p className="text-[calc(13*var(--u))] text-white/70 mt-[calc(4*var(--u))]">
                  Premios de Diseño
                </p>
              </div>
              <span className="w-[calc(32*var(--u))] h-[calc(32*var(--u))] rounded-full bg-[#C25A0A] flex items-center justify-center text-white">
                <ArrowUpRight className="w-[calc(14*var(--u))] h-[calc(14*var(--u))]" />
              </span>
            </div>

            {/* Warm Gold-Amber SVG Laurel Badge */}
            <div className="my-[calc(14*var(--u))] md:my-0 flex items-center justify-center">
              <svg
                viewBox="0 0 210 92"
                className="w-[calc(190*var(--u))] h-[calc(84*var(--u))] text-[#F59E0B]"
                role="img"
                aria-label="Mejor Diseño Canino 2026"
              >
                <path
                  d="M42 74 C22 58, 22 30, 44 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
                <ellipse cx="26" cy="48" rx="6" ry="3" transform="rotate(-35 26 48)" fill="currentColor" opacity="0.85" />
                <ellipse cx="28" cy="34" rx="6" ry="3" transform="rotate(-20 28 34)" fill="currentColor" opacity="0.85" />
                <ellipse cx="35" cy="22" rx="5.5" ry="2.8" transform="rotate(10 35 22)" fill="currentColor" opacity="0.85" />
                <ellipse cx="32" cy="62" rx="6" ry="3" transform="rotate(-55 32 62)" fill="currentColor" opacity="0.85" />

                <path
                  d="M168 74 C188 58, 188 30, 166 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
                <ellipse cx="184" cy="48" rx="6" ry="3" transform="rotate(35 184 48)" fill="currentColor" opacity="0.85" />
                <ellipse cx="182" cy="34" rx="6" ry="3" transform="rotate(20 182 34)" fill="currentColor" opacity="0.85" />
                <ellipse cx="175" cy="22" rx="5.5" ry="2.8" transform="rotate(-10 175 22)" fill="currentColor" opacity="0.85" />
                <ellipse cx="178" cy="62" rx="6" ry="3" transform="rotate(55 178 62)" fill="currentColor" opacity="0.85" />

                <text
                  x="105"
                  y="40"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.8"
                  fontFamily="Archivo, sans-serif"
                >
                  MEJOR DISEÑO
                </text>
                <text
                  x="105"
                  y="54"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="1.8"
                  fontFamily="Archivo, sans-serif"
                >
                  CANINO
                </text>
                <text
                  x="105"
                  y="70"
                  textAnchor="middle"
                  fill="#F59E0B"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="2"
                >
                  2026
                </text>
              </svg>
            </div>

            <p className="text-[calc(12.5*var(--u))] leading-[1.4] text-white/70">
              Reconocidos en ergonomía canina y manufactura libre de plásticos. Ver catálogo completo.
            </p>
          </div>

          {/* Card 3: Portrait Card (clipped cleanly by panel right edge) */}
          <div
            onClick={onOpenCatalog}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onOpenCatalog();
            }}
            className="trust-card w-full md:w-[calc(230*var(--u))] overflow-hidden bg-[#ECEFF3] border border-slate-200/80 cursor-pointer"
          >
            <img
              src={TRUST_PORTRAIT_IMAGE}
              alt="Weimaraner con collar blanco minimalista en perfil"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
