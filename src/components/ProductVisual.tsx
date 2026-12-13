import React, { useState } from 'react';
import { PetProduct } from '../data/products';

interface ProductVisualProps {
  product: PetProduct;
  variantHex?: string;
  className?: string;
  compact?: boolean;
}

const DEFAULT_HEX = '#C25A0A';

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  variantHex,
  className = '',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const accent = variantHex || product.variants[0]?.hex || DEFAULT_HEX;

  const renderVectorStudio = () => {
    const svgClass = compact
      ? 'w-4/5 h-4/5 drop-shadow-[0_12px_18px_rgba(17,24,39,0.14)]'
      : 'w-[76%] h-[76%] drop-shadow-[0_20px_28px_rgba(17,24,39,0.14)] transition-colors duration-300';

    switch (product.id) {
      case 'rastreador-gps-titanio':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="186" rx="74" ry="14" fill="#94A3B8" opacity="0.24" />
            <rect x="64" y="103" width="192" height="34" rx="17" fill="#232830" />
            <rect x="74" y="108" width="172" height="24" rx="12" fill="none" stroke="#475569" strokeWidth="1" opacity="0.45" />
            <circle cx="160" cy="120" r="56" fill="#CBD5E1" />
            <circle cx="160" cy="120" r="49" fill="#F1F5F9" />
            <circle cx="160" cy="120" r="39" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.9" />
            <circle cx="160" cy="120" r="37.5" fill="none" stroke="#64748B" strokeWidth="0.7" opacity="0.4" />
            <circle cx="160" cy="96" r="4.5" fill={accent} />
            <text x="160" y="125" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="700" letterSpacing="3.5" fontFamily="Archivo, sans-serif">
              GIDY
            </text>
            <text x="160" y="139" textAnchor="middle" fill="#64748B" fontSize="6.5" fontWeight="500" letterSpacing="2" fontFamily="monospace">
              GPS · IP68
            </text>
          </svg>
        );

      case 'disco-aerodinamico-flex':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="176" rx="92" ry="16" fill="#94A3B8" opacity="0.24" />
            <ellipse cx="160" cy="128" rx="102" ry="44" fill={accent} />
            <ellipse cx="160" cy="123" rx="102" ry="41" fill={accent} opacity="0.88" />
            <ellipse cx="160" cy="121" rx="88" ry="33" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.35" />
            <ellipse cx="160" cy="120" rx="64" ry="22" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.28" />
            <ellipse cx="160" cy="119" rx="34" ry="11" fill="#000000" opacity="0.08" />
          </svg>
        );

      case 'tapete-olfativo-fieltro':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="184" rx="96" ry="14" fill="#94A3B8" opacity="0.24" />
            <rect x="64" y="64" width="192" height="114" rx="14" fill="#23272F" />
            <rect x="74" y="72" width="172" height="98" rx="10" fill={accent} opacity="0.22" />
            {[0, 1, 2, 3].map((col) =>
              [0, 1, 2].map((row) => (
                <g key={`${col}-${row}`} transform={`translate(${88 + col * 42}, ${84 + row * 31})`}>
                  <rect width="26" height="22" rx="6" fill={accent} opacity={0.78 + ((col + row) % 2) * 0.16} />
                  <path d="M5 11 Q13 4 21 11" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.38" />
                </g>
              ))
            )}
          </svg>
        );

      case 'mordedor-conico-caucho':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="186" rx="58" ry="13" fill="#94A3B8" opacity="0.26" />
            <ellipse cx="160" cy="160" rx="46" ry="22" fill={accent} />
            <ellipse cx="160" cy="130" rx="36" ry="19" fill={accent} stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2" />
            <ellipse cx="160" cy="100" rx="28" ry="16" fill={accent} stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />
            <ellipse cx="160" cy="74" rx="20" ry="11" fill={accent} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
            <ellipse cx="160" cy="74" rx="8" ry="4" fill="#141619" opacity="0.45" />
          </svg>
        );

      case 'almohada-cervical-lino':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="182" rx="88" ry="15" fill="#94A3B8" opacity="0.24" />
            <path
              d="M78 152 C70 94, 102 58, 160 58 C218 58, 250 94, 242 152 C238 176, 206 178, 198 156 C192 134, 184 114, 160 114 C136 114, 128 134, 122 156 C114 178, 82 176, 78 152 Z"
              fill={accent}
            />
            <path
              d="M96 146 C92 102, 114 74, 160 74 C206 74, 228 102, 224 146"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.4"
            />
          </svg>
        );

      case 'base-elevada-fresno':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="184" rx="108" ry="13" fill="#94A3B8" opacity="0.24" />
            {/* Wooden Legs */}
            <rect x="64" y="138" width="12" height="38" rx="3" fill="#C9A882" />
            <rect x="244" y="138" width="12" height="38" rx="3" fill="#C9A882" />
            <rect x="90" y="128" width="10" height="34" rx="3" fill="#B28E67" />
            <rect x="220" y="128" width="10" height="34" rx="3" fill="#B28E67" />
            {/* Ash Frame */}
            <polygon points="54,132 94,94 266,94 234,132" fill="#D4B896" />
            {/* Tensioned Mesh */}
            <polygon points="66,126 98,100 254,100 228,126" fill={accent} />
            <line x1="78" y1="120" x2="238" y2="120" stroke="#FFFFFF" strokeWidth="1" opacity="0.28" />
          </svg>
        );

      case 'protector-sofa-impermeable':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="184" rx="98" ry="14" fill="#94A3B8" opacity="0.24" />
            <rect x="66" y="72" width="188" height="96" rx="14" fill={accent} />
            <rect x="76" y="82" width="168" height="68" rx="10" fill="#FFFFFF" opacity="0.14" />
            {/* Bolster lip */}
            <rect x="66" y="140" width="188" height="32" rx="14" fill={accent} stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" />
            <line x1="115" y1="84" x2="115" y2="140" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
            <line x1="160" y1="84" x2="160" y2="140" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
            <line x1="205" y1="84" x2="205" y2="140" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
          </svg>
        );

      case 'correa-manos-libres':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="184" rx="76" ry="12" fill="#94A3B8" opacity="0.22" />
            <path
              d="M92 152 C74 114, 102 64, 160 64 C218 64, 246 114, 228 152 C214 176, 174 172, 160 148 C146 124, 126 112, 108 130"
              fill="none"
              stroke={accent}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <circle cx="160" cy="64" r="11" fill="none" stroke="#1E293B" strokeWidth="4" />
            <rect x="198" y="144" width="24" height="12" rx="4" fill="#334155" transform="rotate(-30 210 150)" />
          </svg>
        );

      case 'dispensador-bolsas-aluminio':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="186" rx="48" ry="11" fill="#94A3B8" opacity="0.26" />
            {/* Loop */}
            <path d="M160 54 C146 54, 142 74, 152 80 L168 80 C178 74, 174 54, 160 54 Z" fill="none" stroke="#1E293B" strokeWidth="4" />
            {/* Cylinder Body */}
            <rect x="128" y="80" width="64" height="96" rx="14" fill={accent} />
            <rect x="128" y="80" width="64" height="16" rx="6" fill="#1E293B" opacity="0.35" />
            {/* Dispensing Cross */}
            <ellipse cx="160" cy="132" rx="10" ry="14" fill="#141619" opacity="0.65" />
            <path d="M156 132 L164 132 M160 126 L160 138" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
          </svg>
        );

      case 'bolsa-premios-magnetica':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="184" rx="68" ry="12" fill="#94A3B8" opacity="0.24" />
            <rect x="102" y="74" width="116" height="98" rx="20" fill={accent} />
            <path d="M102 96 Q160 118 218 96" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" />
            <rect x="148" y="102" width="24" height="10" rx="5" fill="#141619" opacity="0.75" />
            <rect x="108" y="130" width="104" height="32" rx="10" fill="#000000" opacity="0.14" />
          </svg>
        );

      case 'tapete-silicona-antiderrame':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="182" rx="112" ry="14" fill="#94A3B8" opacity="0.22" />
            <rect x="46" y="74" width="228" height="102" rx="18" fill={accent} />
            <rect x="54" y="82" width="212" height="86" rx="13" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.35" />
            <circle cx="114" cy="125" r="28" fill="#000000" opacity="0.1" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
            <circle cx="206" cy="125" r="28" fill="#000000" opacity="0.1" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
          </svg>
        );

      case 'contenedor-hermetico-acero':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="186" rx="64" ry="13" fill="#94A3B8" opacity="0.26" />
            <rect x="102" y="76" width="116" height="102" rx="14" fill={accent} />
            <rect x="98" y="64" width="124" height="20" rx="8" fill="#1E293B" />
            <rect x="140" y="56" width="40" height="8" rx="4" fill="#D4B896" />
            <rect x="122" y="114" width="76" height="22" rx="4" fill="#FFFFFF" opacity="0.2" />
            <text x="160" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" letterSpacing="2.5" fontFamily="Archivo, sans-serif">
              8L · SEAL
            </text>
          </svg>
        );

      case 'botella-paseo-filtro':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="188" rx="46" ry="10" fill="#94A3B8" opacity="0.24" />
            {/* Bottle Body */}
            <rect x="132" y="96" width="56" height="84" rx="12" fill={accent} />
            {/* Collar */}
            <rect x="130" y="82" width="60" height="16" rx="4" fill="#1E293B" />
            {/* Fold-out Trough */}
            <path d="M126 62 C126 52, 194 52, 194 62 L188 82 L132 82 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="160" cy="90" r="4" fill={accent} />
          </svg>
        );

      case 'medidor-racion-acero':
        return (
          <svg viewBox="0 0 320 240" className={svgClass} role="img" aria-label={product.name}>
            <ellipse cx="160" cy="176" rx="78" ry="12" fill="#94A3B8" opacity="0.22" />
            {/* Ash Handle */}
            <rect x="174" y="110" width="84" height="16" rx="8" fill="#D4B896" />
            {/* Cup */}
            <path d="M74 88 L178 88 L166 156 C164 162, 88 162, 86 156 Z" fill={accent} />
            <ellipse cx="126" cy="88" rx="52" ry="12" fill="#FFFFFF" opacity="0.35" />
            <line x1="100" y1="114" x2="124" y2="114" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.55" />
            <line x1="104" y1="132" x2="122" y2="132" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.55" />
          </svg>
        );

      default:
        return (
          <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
            <div
              className="w-12 h-12 rounded-xl border border-slate-300 bg-white/85 flex items-center justify-center mb-2"
              style={{ color: accent }}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-800">{product.name}</span>
          </div>
        );
    }
  };

  if (product.isVectorStudio || !product.image || imgError) {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F6F7FA] via-[#EFF2F6] to-[#E6EBF2] overflow-hidden select-none ${className}`}
        aria-label={product.name}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.92),transparent_72%)]" />
        {renderVectorStudio()}
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={`${product.name} — ${product.material}`}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`w-full h-full object-cover object-center ${className}`}
    />
  );
};
