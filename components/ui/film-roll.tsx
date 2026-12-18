'use client';

import { cn } from '@/lib/utils';

interface FilmRollProps {
  className?: string;
  paused?: boolean;
  speed?: number; // 1 = normal, 2 = 2x faster, 0.5 = slower
}

export default function FilmRoll({
  className,
  paused = false,
  speed = 1,
}: FilmRollProps) {
  const durationSec = Math.max(0.8, 4 / speed);
  const playState = paused ? 'paused' : 'running';

  // Multi-loop serpentine centerline matching the flowing 3-bend ribbon
  const serpentinePath =
    'M 235 316 C 350 356, 445 305, 425 236 C 405 168, 275 186, 295 104 C 315 24, 465 18, 495 108 C 520 185, 608 205, 682 132';

  return (
    <div className={cn('relative w-full max-w-4xl select-none', className)}>
      <style>{`
        @keyframes film-reel-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes film-strip-flow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -108; }
        }
        @keyframes film-ribbon-wave {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(-0.5deg); }
        }
        @keyframes film-glow-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.85; }
        }
      `}</style>

      <svg
        viewBox="0 -30 760 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_26px_60px_rgba(212,175,55,0.22)]"
        role="img"
        aria-label="Animated 3D gold cinema film roller with multi-loop flowing filmstrip">
        <defs>
          {/* Brushed Metallic Gold Gradients for 3D Roller */}
          <linearGradient id="goldFlangeFront" x1="65" y1="145" x2="305" y2="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF5C4" />
            <stop offset="22%" stopColor="#F5D36A" />
            <stop offset="52%" stopColor="#D4AF37" />
            <stop offset="82%" stopColor="#9C7519" />
            <stop offset="100%" stopColor="#634709" />
          </linearGradient>

          <linearGradient id="goldFlangeBack" x1="30" y1="145" x2="250" y2="385" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DFBA52" />
            <stop offset="55%" stopColor="#8E6914" />
            <stop offset="100%" stopColor="#453105" />
          </linearGradient>

          <linearGradient id="rollerRimShade" x1="130" y1="148" x2="180" y2="395" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3CE63" />
            <stop offset="50%" stopColor="#7C5C12" />
            <stop offset="100%" stopColor="#3B2B06" />
          </linearGradient>

          {/* 3D Extruded Metal Side-Wall Gradient */}
          <linearGradient id="extrudeWallGrad" x1="188" y1="148" x2="188" y2="404" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF5C4" />
            <stop offset="18%" stopColor="#B8891E" />
            <stop offset="48%" stopColor="#5E450A" />
            <stop offset="78%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#3B2B06" />
          </linearGradient>

          {/* 3D Film Spool Cylinder Shading */}
          <linearGradient id="filmSpoolSide" x1="140" y1="160" x2="140" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A2A35" />
            <stop offset="30%" stopColor="#121218" />
            <stop offset="65%" stopColor="#09090D" />
            <stop offset="88%" stopColor="#252530" />
            <stop offset="100%" stopColor="#0E0E13" />
          </linearGradient>

          <linearGradient id="hubGold" x1="168" y1="242" x2="225" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF2B8" />
            <stop offset="35%" stopColor="#C99E2C" />
            <stop offset="75%" stopColor="#5E450A" />
            <stop offset="100%" stopColor="#2A1F05" />
          </linearGradient>

          {/* Serpentine Filmstrip Gradients */}
          <linearGradient id="filmStripFill" x1="230" y1="340" x2="690" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E0E13" />
            <stop offset="45%" stopColor="#1B1B24" />
            <stop offset="75%" stopColor="#13131A" />
            <stop offset="100%" stopColor="#09090D" />
          </linearGradient>

          <linearGradient id="goldEdge" x1="230" y1="340" x2="690" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C99E2C" />
            <stop offset="55%" stopColor="#FCE79C" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.2" />
          </linearGradient>

          <radialGradient id="ambientGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.34" />
            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>

          {/* Mask that carves out the center so sprockets appear cleanly on BOTH edges of the serpentine path */}
          <mask
            id="sprocketEdgeMask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="-30"
            width="760"
            height="500">
            <rect x="0" y="-30" width="760" height="500" fill="white" />
            <path
              d={serpentinePath}
              stroke="black"
              strokeWidth="46"
              strokeLinecap="round"
            />
          </mask>

          {/* Soft fade-out at the far right tip of the ribbon */}
          <linearGradient id="ribbonFadeGrad" x1="560" y1="160" x2="705" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="45%" stopColor="white" stopOpacity="0.85" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask
            id="ribbonTipMask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="-30"
            width="760"
            height="500">
            <rect x="0" y="-30" width="760" height="500" fill="white" />
            <rect x="560" y="-30" width="200" height="500" fill="url(#ribbonFadeGrad)" />
          </mask>
        </defs>

        {/* Ambient Gold Glow */}
        <ellipse
          cx="185"
          cy="275"
          rx="185"
          ry="130"
          fill="url(#ambientGold)"
          style={{
            animation: `film-glow-pulse ${durationSec * 1.2}s ease-in-out infinite`,
            animationPlayState: playState,
          }}
        />

        {/* Ground Shadow */}
        <ellipse cx="168" cy="404" rx="146" ry="18" fill="#000000" fillOpacity="0.28" />

        {/* === MULTI-LOOP SERPENTINE FILMSTRIP === */}
        <g
          mask="url(#ribbonTipMask)"
          style={{
            transformOrigin: '240px 316px',
            animation: `film-ribbon-wave ${durationSec * 1.5}s ease-in-out infinite`,
            animationPlayState: playState,
          }}>
          {/* Outer Gold Rim */}
          <path
            d={serpentinePath}
            stroke="url(#goldEdge)"
            strokeWidth="72"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dark Filmstrip Core */}
          <path
            d={serpentinePath}
            stroke="url(#filmStripFill)"
            strokeWidth="66"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dual-Edge Sprocket Holes (masked along exact centerline) */}
          <g mask="url(#sprocketEdgeMask)">
            <path
              d={serpentinePath}
              stroke="#FFF2B8"
              strokeWidth="58"
              strokeDasharray="6 10"
              style={{
                animation: `film-strip-flow ${durationSec}s linear infinite`,
                animationPlayState: playState,
              }}
            />
          </g>

          {/* Moving Movie Frame Windows */}
          <path
            d={serpentinePath}
            stroke="#D4AF37"
            strokeOpacity="0.22"
            strokeWidth="38"
            strokeDasharray="34 20"
            style={{
              animation: `film-strip-flow ${durationSec}s linear infinite`,
              animationPlayState: playState,
            }}
          />

          {/* Crisp Gold Divider Bars Between Frames */}
          <path
            d={serpentinePath}
            stroke="#FBE7A1"
            strokeOpacity="0.65"
            strokeWidth="42"
            strokeDasharray="3 51"
            style={{
              animation: `film-strip-flow ${durationSec}s linear infinite`,
              animationPlayState: playState,
            }}
          />
        </g>

        {/* === TRUE 3D PERSPECTIVE CINEMA ROLLER === */}
        {/* Back Flange (3D Plate Thickness + Face) */}
        <path
          d="M 128 140 L 138 140 A 96 128 0 0 1 138 396 L 128 396 A 96 128 0 0 1 128 140 Z"
          fill="url(#extrudeWallGrad)"
          stroke="#3B2B08"
          strokeWidth="2"
        />
        <ellipse
          cx="138"
          cy="268"
          rx="96"
          ry="128"
          fill="url(#goldFlangeBack)"
          stroke="#3B2B08"
          strokeWidth="2.5"
        />

        {/* 3D Wound Film Spool Cylinder Between Flanges */}
        <path
          d="M 138 162 L 188 170 A 80 106 0 0 1 188 382 L 138 374 A 80 106 0 0 1 138 162 Z"
          fill="url(#filmSpoolSide)"
          stroke="#1F1F28"
          strokeWidth="2"
        />
        {/* Wound Film Edge Ridges */}
        <ellipse cx="148" cy="270" rx="82" ry="108" fill="none" stroke="#2D2D3A" strokeWidth="1.5" />
        <ellipse cx="158" cy="272" rx="82" ry="108" fill="none" stroke="#1A1A23" strokeWidth="2" />
        <ellipse cx="168" cy="273" rx="82" ry="108" fill="none" stroke="#2E2E3B" strokeWidth="1.5" />
        <ellipse cx="178" cy="275" rx="82" ry="108" fill="none" stroke="#181820" strokeWidth="2" />

        {/* Front Flange 3D Extruded Edge Wall (gives plate thickness) */}
        <path
          d="M 180 148 L 190 148 A 96 128 0 0 1 190 404 L 180 404 A 96 128 0 0 1 180 148 Z"
          fill="url(#extrudeWallGrad)"
          stroke="#3B2B08"
          strokeWidth="2"
        />

        {/* Front Flange Face (Foreshortened 3D Ellipse) */}
        <ellipse
          cx="190"
          cy="276"
          rx="96"
          ry="128"
          fill="url(#goldFlangeFront)"
          stroke="#4A3608"
          strokeWidth="2.5"
        />

        {/* Metallic Specular Rim Highlight */}
        <ellipse
          cx="190"
          cy="276"
          rx="90"
          ry="121"
          fill="none"
          stroke="#FFF5C4"
          strokeOpacity="0.65"
          strokeWidth="1.8"
        />

        {/* Foreshortened 3D Rotating Spokes, Keystone Cutouts & Bolts */}
        <g transform="translate(190, 276) scale(0.75, 1) translate(-190, -276)">
          <g
            style={{
              transformOrigin: '190px 276px',
              animation: `film-reel-spin ${durationSec}s linear infinite`,
              animationPlayState: playState,
            }}>
            {/* Precision Degree Tick Ring */}
            <circle
              cx="190"
              cy="276"
              r="102"
              stroke="#5E450A"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="2 7"
            />

            {/* Inner Structural Ring */}
            <circle
              cx="190"
              cy="276"
              r="48"
              stroke="#4A3608"
              strokeOpacity="0.65"
              strokeWidth="2.2"
            />

            {/* 6 Cinema Projector Spokes & 3D Beveled Keystone Cutouts */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 190 276)`}>
                {/* Cutout Outer Bevel Wall */}
                <path
                  d="M 175 216 L 166 188 A 90 90 0 0 1 214 188 L 205 216 A 58 58 0 0 0 175 216 Z"
                  fill="#6E5110"
                  stroke="#FFEFA8"
                  strokeOpacity="0.55"
                  strokeWidth="1.4"
                />
                {/* Deep Cutout Revealing Dark Film Coil Behind */}
                <path
                  d="M 177 214 L 169 192 A 84 84 0 0 1 211 192 L 203 214 A 55 55 0 0 0 177 214 Z"
                  fill="#0F0F15"
                  stroke="#3B2B08"
                  strokeWidth="2"
                />
                {/* Spoke Center Ridge */}
                <line
                  x1="190"
                  y1="224"
                  x2="190"
                  y2="246"
                  stroke="#FFF2B8"
                  strokeOpacity="0.6"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Outer Spoke Rivet */}
                <circle
                  cx="190"
                  cy="178"
                  r="3.2"
                  fill="#FFF2B8"
                  stroke="#5E450A"
                  strokeWidth="1.2"
                />
              </g>
            ))}

            {/* 6 Hub Hex Bolts */}
            {[30, 90, 150, 210, 270, 330].map((deg) => (
              <circle
                key={`bolt-${deg}`}
                cx="190"
                cy="249"
                r="3"
                fill="#FBE7A1"
                stroke="#4A3608"
                strokeWidth="1.2"
                transform={`rotate(${deg} 190 276)`}
              />
            ))}

            {/* 3-Prong Cinema Spindle Lock Marks */}
            {[0, 120, 240].map((deg) => (
              <rect
                key={`prong-${deg}`}
                x="188"
                y="258"
                width="4"
                height="9"
                rx="1.5"
                fill="#FBE7A1"
                transform={`rotate(${deg} 190 276)`}
              />
            ))}
          </g>
        </g>

        {/* 3D Protruding Center Spindle Cap */}
        <path
          d="M 190 242 L 206 242 A 26 34 0 0 1 206 310 L 190 310 A 26 34 0 0 1 190 242 Z"
          fill="url(#extrudeWallGrad)"
          stroke="#4A3608"
          strokeWidth="2"
        />
        <ellipse
          cx="206"
          cy="276"
          rx="26"
          ry="34"
          fill="url(#hubGold)"
          stroke="#FBE7A1"
          strokeWidth="2.5"
        />
        <ellipse
          cx="208"
          cy="276"
          rx="14"
          ry="18"
          fill="#18181F"
          stroke="#D4AF37"
          strokeWidth="2"
        />
        <ellipse
          cx="209"
          cy="276"
          rx="7"
          ry="9"
          fill="#0B0B0E"
          stroke="#8E6B16"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
