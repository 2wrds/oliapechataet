import { useState } from 'react';
import { Box } from 'lucide-react';
import { Product, ProductColor, StudioIllustrationId } from '../types/shop';

interface ProductVisualProps {
  product: Product;
  selectedColor: ProductColor;
  className?: string;
  interactiveHover?: boolean;
}

function StudioIllustration({
  id,
  color,
}: {
  id: StudioIllustrationId;
  color: ProductColor;
}) {
  const base = color.hex;
  const shade = color.shadeHex;
  const isDark = color.id === 'graphite' || color.id === 'espresso';
  const strokeColor = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(31,27,24,0.12)';
  const highlightColor = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.65)';
  const lineTexture = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(31,27,24,0.05)';

  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full select-none"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F1EA" />
          <stop offset="100%" stopColor="#E9E2D6" />
        </linearGradient>
        <linearGradient id={`plinth-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4DDD0" />
          <stop offset="100%" stopColor="#D7CEC0" />
        </linearGradient>
        <radialGradient id={`shadow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(31,27,24,0.20)" />
          <stop offset="65%" stopColor="rgba(31,27,24,0.07)" />
          <stop offset="100%" stopColor="rgba(31,27,24,0)" />
        </radialGradient>
        <pattern
          id={`pla-lines-${id}`}
          width="8"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="2" x2="8" y2="2" stroke={lineTexture} strokeWidth="0.7" />
        </pattern>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="300" fill={`url(#bg-${id})`} />
      {/* Subtle natural window light beam */}
      <polygon
        points="0,0 190,0 290,300 0,300"
        fill="rgba(255,255,255,0.22)"
      />
      {/* Travertine tabletop surface */}
      <rect x="0" y="216" width="400" height="84" fill={`url(#plinth-${id})`} />
      <line x1="0" y1="216" x2="400" y2="216" stroke="rgba(31,27,24,0.07)" strokeWidth="1" />

      {/* Ground ambient shadow */}
      <ellipse cx="200" cy="236" rx="108" ry="16" fill={`url(#shadow-${id})`} />

      {id === 'ps5-slim-stand' && (
        <g>
          {/* Console silhouette ghost in subtle warm white behind stands */}
          <path
            d="M116,96 C118,86 124,82 134,82 L268,82 C278,82 284,86 286,96 L292,196 C292,202 288,206 280,206 L122,206 C114,206 110,202 110,196 Z"
            fill="#FAF8F4"
            stroke="rgba(31,27,24,0.10)"
            strokeWidth="1.2"
          />
          <rect x="195" y="83" width="10" height="122" fill="#2A2623" opacity="0.82" />
          {/* Left 3D-printed architectural stand */}
          <path
            d="M104,198 L166,198 L174,232 L98,232 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M104,198 L166,198 L160,185 L112,185 Z"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1"
          />
          <path d="M104,198 L166,198 L174,232 L98,232 Z" fill={`url(#pla-lines-${id})`} />
          {/* Right 3D-printed architectural stand */}
          <path
            d="M234,198 L296,198 L302,232 L226,232 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M234,198 L296,198 L288,185 L240,185 Z"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1"
          />
          <path d="M234,198 L296,198 L302,232 L226,232 Z" fill={`url(#pla-lines-${id})`} />
          <line x1="106" y1="201" x2="164" y2="201" stroke={highlightColor} strokeWidth="1.2" />
          <line x1="236" y1="201" x2="294" y2="201" stroke={highlightColor} strokeWidth="1.2" />
        </g>
      )}

      {id === 'headphone-stand' && (
        <g>
          {/* Base tray */}
          <ellipse cx="200" cy="224" rx="64" ry="14" fill={shade} stroke={strokeColor} strokeWidth="1.2" />
          <ellipse cx="200" cy="218" rx="64" ry="13" fill={base} stroke={strokeColor} strokeWidth="1.2" />
          <ellipse cx="200" cy="218" rx="46" ry="8" fill={shade} opacity="0.55" />
          {/* Sculptural arched neck */}
          <path
            d="M192,218 L192,94 C192,76 208,76 208,94 L208,218 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M192,218 L192,94 C192,84 196,80 200,80 L200,218 Z"
            fill={highlightColor}
            opacity="0.35"
          />
          {/* Top curved cradle */}
          <path
            d="M158,88 C176,72 224,72 242,88 L236,102 C220,90 180,90 164,102 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M158,88 C176,72 224,72 242,88 L236,102 C220,90 180,90 164,102 Z"
            fill={`url(#pla-lines-${id})`}
          />
          {/* Subtle headphone silhouette resting cleanly */}
          <path
            d="M152,138 C152,88 248,88 248,138"
            fill="none"
            stroke="#443D37"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.72"
          />
          <rect x="142" y="132" width="16" height="34" rx="8" fill="#352F2A" opacity="0.82" />
          <rect x="242" y="132" width="16" height="34" rx="8" fill="#352F2A" opacity="0.82" />
        </g>
      )}

      {id === 'marker-stand' && (
        <g>
          {/* Side angled frame */}
          <polygon
            points="126,112 254,84 282,226 118,226"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <polygon
            points="118,120 246,92 272,226 118,226"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <polygon
            points="118,120 246,92 272,226 118,226"
            fill={`url(#pla-lines-${id})`}
          />
          {/* Tiered marker cells */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              {[0, 1, 2, 3, 4].map((col) => {
                const x = 134 + col * 24 + row * 3;
                const y = 128 + row * 22 - col * 4;
                return (
                  <g key={col}>
                    <rect
                      x={x}
                      y={y}
                      width="15"
                      height="15"
                      rx="3"
                      fill={shade}
                      stroke={strokeColor}
                      strokeWidth="0.9"
                    />
                    {(row + col) % 2 === 0 && (
                      <rect
                        x={x + 2}
                        y={y - 12}
                        width="11"
                        height="16"
                        rx="2"
                        fill={col % 2 === 0 ? '#7D746A' : '#B89B7C'}
                      />
                    )}
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      )}

      {id === 'phone-dock' && (
        <g>
          {/* Minimalist smartphone outline */}
          <rect
            x="160"
            y="62"
            width="82"
            height="148"
            rx="12"
            fill="#2B2724"
            stroke="rgba(31,27,24,0.2)"
            strokeWidth="1.5"
          />
          <rect x="165" y="68" width="72" height="136" rx="8" fill="#FAF7F2" />
          <line x1="188" y1="74" x2="214" y2="74" stroke="#D5CDC1" strokeWidth="2.5" strokeLinecap="round" />
          {/* 3D printed angled dock cradle */}
          <path
            d="M144,186 L256,186 L266,228 L134,228 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M144,186 L256,186 L256,204 L144,204 Z"
            fill={highlightColor}
            opacity="0.3"
          />
          {/* Cable channel slot */}
          <rect x="193" y="196" width="14" height="32" rx="3" fill={shade} />
          <path
            d="M144,186 L256,186 L266,228 L134,228 Z"
            fill={`url(#pla-lines-${id})`}
          />
        </g>
      )}

      {id === 'cosmetics-organizer' && (
        <g>
          {/* Back tall ribbed tray */}
          <rect
            x="112"
            y="108"
            width="176"
            height="112"
            rx="10"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          {/* Decorative cosmetic bottles */}
          <rect x="134" y="74" width="26" height="58" rx="6" fill="#FAF7F2" stroke={strokeColor} strokeWidth="1" />
          <rect x="141" y="64" width="12" height="12" rx="2" fill="#9A7B5C" />
          <rect x="174" y="84" width="22" height="48" rx="11" fill="#E6DED2" stroke={strokeColor} strokeWidth="1" />
          <rect x="214" y="68" width="8" height="64" rx="3" fill="#463E38" />
          <rect x="230" y="76" width="8" height="56" rx="3" fill="#8E7967" />
          {/* Front stepped organizer body */}
          <rect
            x="104"
            y="148"
            width="192"
            height="80"
            rx="10"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <rect
            x="104"
            y="148"
            width="192"
            height="80"
            rx="10"
            fill={`url(#pla-lines-${id})`}
          />
          {/* Fluted vertical ribs */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => (
            <line
              key={idx}
              x1={120 + idx * 14.5}
              y1="154"
              x2={120 + idx * 14.5}
              y2="222"
              stroke={strokeColor}
              strokeWidth="1"
            />
          ))}
        </g>
      )}

      {id === 'cable-holder' && (
        <g>
          {/* Weighted block with 5 slots */}
          <rect
            x="96"
            y="174"
            width="208"
            height="54"
            rx="12"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <rect
            x="96"
            y="174"
            width="208"
            height="18"
            rx="10"
            fill={highlightColor}
            opacity="0.35"
          />
          <rect
            x="96"
            y="174"
            width="208"
            height="54"
            rx="12"
            fill={`url(#pla-lines-${id})`}
          />
          {/* 5 cable channels + neat cords */}
          {[0, 1, 2, 3, 4].map((slot) => {
            const cx = 128 + slot * 36;
            return (
              <g key={slot}>
                <path
                  d={`M${cx},152 L${cx},196`}
                  stroke={slot === 1 ? '#8C7B6B' : '#3E3834'}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <rect x={cx - 4} y="138" width="8" height="16" rx="2.5" fill="#B8AEA1" />
                <circle cx={cx} cy="196" r="7" fill={shade} stroke={strokeColor} strokeWidth="1" />
              </g>
            );
          })}
        </g>
      )}

      {id === 'decor-figurine' && (
        <g>
          {/* Outer sculptural arch */}
          <path
            d="M142,228 L142,134 C142,88 228,88 228,134 L228,228 L198,228 L198,138 C198,118 172,118 172,138 L172,228 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M142,228 L142,134 C142,88 228,88 228,134 L228,228 L198,228 L198,138 C198,118 172,118 172,138 L172,228 Z"
            fill={`url(#pla-lines-${id})`}
          />
          {/* Intersecting smaller arch */}
          <path
            d="M188,228 L188,162 C188,130 258,130 258,162 L258,228 L234,228 L234,166 C234,152 212,152 212,166 L212,228 Z"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <path
            d="M188,228 L188,162 C188,130 258,130 258,162 L258,228 L234,228 L234,166 C234,152 212,152 212,166 L212,228 Z"
            fill={`url(#pla-lines-${id})`}
          />
        </g>
      )}

      {id === 'name-plaque' && (
        <g>
          {/* Base stand bar */}
          <polygon
            points="92,196 308,196 318,228 82,228"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          {/* Raised plaque face */}
          <rect
            x="96"
            y="138"
            width="208"
            height="64"
            rx="10"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <rect
            x="96"
            y="138"
            width="208"
            height="64"
            rx="10"
            fill={`url(#pla-lines-${id})`}
          />
          <text
            x="200"
            y="178"
            textAnchor="middle"
            fill={isDark ? '#F3EFE6' : '#2E2620'}
            fontFamily="Cormorant Garamond, Georgia, serif"
            fontSize="30"
            fontWeight="600"
            letterSpacing="2"
          >
            АЛИСА
          </text>
        </g>
      )}

      {id === 'articulated-dragon' && (
        <g>
          {/* Articulated curving segments */}
          {[
            { cx: 112, cy: 196, r: 16 },
            { cx: 136, cy: 184, r: 17 },
            { cx: 162, cy: 178, r: 18 },
            { cx: 188, cy: 182, r: 18 },
            { cx: 214, cy: 192, r: 17 },
            { cx: 240, cy: 202, r: 15 },
            { cx: 264, cy: 204, r: 13 },
            { cx: 286, cy: 198, r: 10 },
          ].map((seg, i) => (
            <g key={i}>
              <ellipse
                cx={seg.cx}
                cy={seg.cy}
                rx={seg.r}
                ry={seg.r * 0.78}
                fill={i % 2 === 0 ? base : shade}
                stroke={strokeColor}
                strokeWidth="1.1"
              />
              {/* Dorsal ridge */}
              <polygon
                points={`${seg.cx - 4},${seg.cy - seg.r * 0.7} ${seg.cx},${seg.cy - seg.r * 1.15} ${seg.cx + 5},${seg.cy - seg.r * 0.7}`}
                fill={shade}
                stroke={strokeColor}
                strokeWidth="0.9"
              />
            </g>
          ))}
          {/* Sculpted head */}
          <path
            d="M84,186 L108,176 L116,196 L94,204 Z"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <polygon points="104,178 118,158 112,182" fill={shade} stroke={strokeColor} strokeWidth="1" />
        </g>
      )}

      {id === 'scandi-fox' && (
        <g>
          {/* Low-poly geometric fox */}
          {/* Tail */}
          <polygon
            points="214,224 274,194 260,226"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1.1"
          />
          <polygon
            points="256,203 274,194 268,208"
            fill="#F3EFE6"
            stroke={strokeColor}
            strokeWidth="0.9"
          />
          {/* Body facets */}
          <polygon
            points="158,226 174,148 228,226"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.1"
          />
          <polygon
            points="174,148 214,174 228,226"
            fill={shade}
            stroke={strokeColor}
            strokeWidth="1.1"
          />
          {/* Chest */}
          <polygon
            points="158,226 174,148 188,226"
            fill={highlightColor}
            opacity="0.45"
          />
          {/* Geometric head & ears */}
          <polygon points="154,128 164,96 178,122" fill={shade} stroke={strokeColor} strokeWidth="1.1" />
          <polygon points="186,122 198,96 206,128" fill={shade} stroke={strokeColor} strokeWidth="1.1" />
          <polygon
            points="146,136 178,120 208,136 178,162"
            fill={base}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <polygon points="172,158 184,158 178,164" fill="#2E2620" />
        </g>
      )}
    </svg>
  );
}

export function ProductVisual({
  product,
  selectedColor,
  className = '',
  interactiveHover = true,
}: ProductVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (product.image && !imageError) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#EAE4DA] ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className={`h-full w-full object-cover ${
            interactiveHover
              ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
              : ''
          }`}
        />
      </div>
    );
  }

  if (product.illustrationId) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#EAE4DA] ${className}`}>
        <div
          className={`h-full w-full ${
            interactiveHover
              ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
              : ''
          }`}
        >
          <StudioIllustration id={product.illustrationId} color={selectedColor} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EAE4DA] p-6 text-center text-[#5C544D] ${className}`}
    >
      <Box className="h-8 w-8 stroke-[1.5]" />
      <span className="text-xs font-medium">{product.name}</span>
    </div>
  );
}
