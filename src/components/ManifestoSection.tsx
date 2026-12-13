import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface ManifestoSectionProps {
  isRecMode: boolean;
  prefersReducedMotion: boolean;
}

interface StatementSegment {
  text: string;
  italic?: boolean;
}

const STATEMENT_LINES: StatementSegment[][] = [
  [
    { text: 'Creamos' },
    { text: 'objetos para tu perro', italic: true },
    { text: 'que duran' },
  ],
  [{ text: 'años, pensados para mañanas activas y' }],
  [
    { text: 'siestas tranquilas.', italic: true },
    { text: 'Cada pieza nace' },
  ],
  [
    { text: 'en nuestro taller, con' },
    { text: 'materiales', italic: true },
  ],
  [
    { text: 'nobles', italic: true },
    { text: 'y cero plásticos descartables.' },
  ],
];

const STORE_BOUTIQUE_IMAGE =
  '/src/assets/images/gidy_luxury_pet_boutique_1797197848712.jpg';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutQuart = (t: number) =>
  t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const ManifestoSection: React.FC<ManifestoSectionProps> = ({
  isRecMode,
  prefersReducedMotion,
}) => {
  const runwayRef = useRef<HTMLDivElement>(null);
  const shadowWrapRef = useRef<HTMLDivElement>(null);
  const clipFrameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const flatLines = useMemo(() => {
    let globalIdx = 0;
    return STATEMENT_LINES.map((segments) => {
      const words: { word: string; italic: boolean; index: number }[] = [];
      segments.forEach((seg) => {
        seg.text.split(' ').forEach((word) => {
          if (word.length > 0) {
            words.push({
              word,
              italic: Boolean(seg.italic),
              index: globalIdx++,
            });
          }
        });
      });
      return words;
    });
  }, []);

  const wordMeta = useMemo(
    () => flatLines.flat().map((w) => ({ italic: w.italic, index: w.index })),
    [flatLines]
  );

  const totalWords = wordMeta.length;

  useEffect(() => {
    const applyVisuals = (enterRaw: number, pinRaw: number) => {
      const enterT = easeOutCubic(clamp01(enterRaw));
      const expandT = easeInOutQuart(clamp01(pinRaw / 0.36));

      // Entrance opacity & gentle vertical rise before the stage pins
      if (shadowWrapRef.current) {
        const opacity = prefersReducedMotion ? 1 : enterT;
        const ty = prefersReducedMotion ? 0 : (1 - enterT) * 32;
        shadowWrapRef.current.style.opacity = opacity.toFixed(4);
        shadowWrapRef.current.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0)`;
      }

      // GPU-accelerated clip-path inset expansion (zero layout reflow!)
      if (clipFrameRef.current) {
        const startX = isMobile ? 6 : 18; // % inset from left/right
        const startY = isMobile ? 19 : 17; // % inset from top/bottom
        const insetX = prefersReducedMotion ? 0 : startX * (1 - expandT);
        const insetY = prefersReducedMotion ? 0 : startY * (1 - expandT);
        const radius = prefersReducedMotion ? 20 : 28 - 8 * expandT;

        clipFrameRef.current.style.clipPath = `inset(${insetY.toFixed(3)}% ${insetX.toFixed(3)}% round ${radius.toFixed(1)}px)`;
      }

      // Subtle architectural camera settle inside the store frame
      if (photoRef.current) {
        const scale = prefersReducedMotion ? 1 : 1.075 - 0.075 * expandT;
        photoRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }

      // Text fades in smoothly once the store frame starts expanding, then reveals word-by-word
      const textFade = prefersReducedMotion
        ? 1
        : easeOutCubic(clamp01((pinRaw - 0.22) / 0.16));

      if (textLayerRef.current) {
        textLayerRef.current.style.opacity = textFade.toFixed(4);
      }

      const fillProgress = prefersReducedMotion
        ? 1.15
        : clamp01((pinRaw - 0.32) / 0.46) * 1.15;

      const softEdge = 3 / Math.max(1, totalWords);

      for (let i = 0; i < totalWords; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const pos = i / Math.max(1, totalWords);
        const t = clamp01((fillProgress - pos) / softEdge);
        const alpha = 0.22 + 0.76 * t;
        if (wordMeta[i].italic) {
          const r = Math.round(255 + (243 - 255) * t);
          const g = Math.round(255 + (207 - 255) * t);
          const b = Math.round(255 + (168 - 255) * t);
          span.style.color = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        } else {
          span.style.color = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        }
      }
    };

    if (prefersReducedMotion) {
      applyVisuals(1, 1);
      return;
    }

    if (isRecMode) {
      let raf = 0;
      const start = performance.now();
      const loop = (now: number) => {
        const t = (now - start) / 1000;
        const enter = clamp01(t / 0.75);
        const pin = clamp01((t - 0.55) / 3.9);
        applyVisuals(enter, pin);
        if (t <= 4.6) raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => cancelAnimationFrame(raf);
    }

    // Smooth inertial lerp engine: transforms stepped mouse-wheel jumps into silk-smooth motion
    let targetEnter = 0;
    let targetPin = 0;
    let currentEnter = 0;
    let currentPin = 0;
    let rafId = 0;

    const readTargets = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      targetEnter = clamp01((vh * 0.92 - rect.top) / (vh * 0.62));
      const maxScroll = Math.max(1, rect.height - vh);
      targetPin = clamp01(-rect.top / maxScroll);
    };

    const tick = () => {
      const dEnter = targetEnter - currentEnter;
      const dPin = targetPin - currentPin;
      const settled = Math.abs(dEnter) < 0.0008 && Math.abs(dPin) < 0.0008;

      if (settled) {
        currentEnter = targetEnter;
        currentPin = targetPin;
        applyVisuals(currentEnter, currentPin);
        rafId = 0;
        return;
      }

      currentEnter += dEnter * 0.14;
      currentPin += dPin * 0.12;
      applyVisuals(currentEnter, currentPin);
      rafId = requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      readTargets();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    readTargets();
    currentEnter = targetEnter;
    currentPin = targetPin;
    applyVisuals(currentEnter, currentPin);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile, isRecMode, prefersReducedMotion, totalWords, wordMeta]);

  return (
    <section id="manifiesto" className="scroll-mt-24 bg-white text-[#141619]">
      {/* 111u White Editorial Bar with Crisp Hairlines */}
      <div className="hero-bar">
        <div className="max-w-[calc(1326*var(--u))] mx-auto h-full px-[calc(18*var(--u))] md:px-0 flex items-center justify-between gap-4">
          <div className="hero-bar-label">
            <span>Gidy</span>
          </div>

          <a
            href="#comunidad"
            className="hero-bar-label inline-flex items-center gap-[calc(10*var(--u))] hover:text-[#C25A0A] transition-colors"
          >
            <span>DESCUBRE MÁS</span>
            <span className="w-[calc(26*var(--u))] h-[calc(26*var(--u))] rounded-full bg-[#C25A0A] text-white flex items-center justify-center">
              <ArrowDown className="w-[calc(13*var(--u))] h-[calc(13*var(--u))]" />
            </span>
          </a>

          <div className="hero-bar-label text-[#6B7280] hidden sm:block">
            ESENCIALES PARA PERROS
          </div>
        </div>
      </div>

      {/* Pinned Scroll Runway (380vh = 280vh static viewport hold for Page 2) */}
      <div ref={runwayRef} className="relative h-[360vh] sm:h-[380vh] bg-white">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center pt-[88px] sm:pt-[100px] pb-4 sm:pb-6 px-3 sm:px-6">
          {/* Outer Drop-Shadow Wrapper bounded cleanly below the fixed Liquid Glass bar */}
          <div
            ref={shadowWrapRef}
            style={{
              filter: 'drop-shadow(0 26px 48px rgba(20, 22, 25, 0.22))',
              willChange: 'transform, opacity',
            }}
            className="w-full h-full max-w-[1440px]"
          >
            <div
              ref={clipFrameRef}
              style={{
                clipPath: isMobile
                  ? 'inset(19% 6% round 28px)'
                  : 'inset(17% 18% round 28px)',
                willChange: 'clip-path',
              }}
              className="relative w-full h-full overflow-hidden bg-[#1A1714]"
            >
              {/* Architectural Pet Boutique Photograph */}
              <img
                ref={photoRef}
                src={STORE_BOUTIQUE_IMAGE}
                alt="Boutique minimalista Gidy para el cuidado de perros"
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{
                  transform: 'scale(1.075)',
                  willChange: 'transform',
                }}
              />

              {/* Moody Left-Weighted Architectural Scrim for Crisp Editorial Contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#120F0D]/82 via-[#120F0D]/40 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/74 via-transparent to-[#120F0D]/20"
              />

              {/* Progressive Word-by-Word Typography Inside the Expanded Boutique Image (5 Ordered Lines) */}
              <div
                ref={textLayerRef}
                style={{ opacity: 0, willChange: 'opacity' }}
                className="relative z-10 h-full w-full flex items-end sm:items-center px-6 sm:px-12 lg:px-16 pb-10 sm:pb-0 pt-10"
              >
                <h2 className="font-inter-tight font-medium text-[20px] sm:text-[26px] md:text-[31px] lg:text-[36px] xl:text-[40px] leading-[1.28] tracking-[-0.024em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.42)]">
                  {flatLines.map((line, lIdx) => (
                    <span key={lIdx} className="block sm:whitespace-nowrap">
                      {line.map(({ word, italic, index }, wIdx) => (
                        <React.Fragment key={index}>
                          <span
                            ref={(el) => {
                              wordRefs.current[index] = el;
                            }}
                            className={italic ? 'italic font-normal' : ''}
                            style={{ color: 'rgba(255, 255, 255, 0.22)' }}
                          >
                            {word}
                          </span>
                          {wIdx < line.length - 1 ? ' ' : ''}
                        </React.Fragment>
                      ))}
                    </span>
                  ))}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
