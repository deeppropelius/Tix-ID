'use client';

import { cn } from '@/lib/utils';

interface VintageProjectorProps {
  className?: string;
  paused?: boolean;
  speed?: number; // 1 = normal, 2 = 2x faster, 0.5 = slower
}

const dustMotes = [
  { cx: 390, cy: 200, r: 2.2, delay: '0s', dur: '5.2s' },
  { cx: 455, cy: 185, r: 1.8, delay: '0.8s', dur: '6.1s' },
  { cx: 520, cy: 235, r: 2.6, delay: '1.4s', dur: '4.8s' },
  { cx: 590, cy: 170, r: 2.0, delay: '0.3s', dur: '5.8s' },
  { cx: 645, cy: 255, r: 2.4, delay: '1.9s', dur: '6.4s' },
  { cx: 485, cy: 255, r: 1.6, delay: '2.2s', dur: '5.0s' },
  { cx: 705, cy: 195, r: 2.1, delay: '1.1s', dur: '6.0s' },
  { cx: 760, cy: 275, r: 1.9, delay: '0.6s', dur: '5.5s' },
  { cx: 620, cy: 135, r: 1.7, delay: '2.6s', dur: '6.3s' },
];

export default function VintageProjector({
  className,
  paused = false,
  speed = 1,
}: VintageProjectorProps) {
  const durationSec = Math.max(0.8, 3.6 / speed);
  const playState = paused ? 'paused' : 'running';

  return (
    <div className={cn('relative w-full max-w-5xl select-none', className)}>
      <style>{`
        @keyframes proj-reel-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes proj-film-thread {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -48; }
        }
        @keyframes proj-beam-flicker {
          0%, 100% { opacity: 0.92; }
          25% { opacity: 0.78; }
          50% { opacity: 0.98; }
          75% { opacity: 0.84; }
        }
        @keyframes proj-mote-drift {
          0%, 100% { transform: translate(0px, 0px); opacity: 0.25; }
          50% { transform: translate(16px, -10px); opacity: 0.9; }
        }
        @keyframes proj-lamp-pulse {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 0.95; }
        }
      `}</style>

      <svg
        viewBox="0 0 900 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_24px_55px_rgba(212,175,55,0.2)]"
        role="img"
        aria-label="Animated vintage 3D brass cinema projector throwing golden light beam">
        <defs>
          {/* Brass & Gold Housing Gradients */}
          <linearGradient id="projBrassBody" x1="110" y1="165" x2="275" y2="315" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#322816" />
            <stop offset="45%" stopColor="#1C1812" />
            <stop offset="100%" stopColor="#0E0D0B" />
          </linearGradient>

          <linearGradient id="projBrassTrim" x1="110" y1="165" x2="275" y2="315" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF2B8" />
            <stop offset="35%" stopColor="#D4AF37" />
            <stop offset="75%" stopColor="#8E6B16" />
            <stop offset="100%" stopColor="#4A3608" />
          </linearGradient>

          <linearGradient id="projReelGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5C4" />
            <stop offset="40%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#6D4F0C" />
          </linearGradient>

          <linearGradient id="projLensBarrel" x1="270" y1="195" x2="270" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF2B8" />
            <stop offset="25%" stopColor="#D4AF37" />
            <stop offset="65%" stopColor="#6E5110" />
            <stop offset="100%" stopColor="#2E2105" />
          </linearGradient>

          <radialGradient id="projLensGlass" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FFF2B8" />
            <stop offset="75%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#5E450A" />
          </radialGradient>

          <linearGradient id="projTripodLeg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6E5110" />
            <stop offset="40%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#3B2B08" />
          </linearGradient>

          {/* Volumetric Light Beam Gradients */}
          <linearGradient id="beamOuterGrad" x1="322" y1="224" x2="880" y2="224" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF8DC" stopOpacity="0.68" />
            <stop offset="25%" stopColor="#F5D061" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="beamCoreGrad" x1="322" y1="224" x2="820" y2="224" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="30%" stopColor="#FFF2B8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="lampHouseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#D97706" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </radialGradient>

          <filter id="beamSoftBlur" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* === VOLUMETRIC GOLDEN LIGHT BEAM === */}
        <g
          style={{
            animation: `proj-beam-flicker ${Math.max(0.6, 1.8 / speed)}s ease-in-out infinite`,
            animationPlayState: playState,
          }}>
          {/* Wide Outer Cone */}
          <polygon
            points="324,202 885,24 885,436 324,248"
            fill="url(#beamOuterGrad)"
            filter="url(#beamSoftBlur)"
          />
          {/* Mid Volumetric Rays */}
          <polygon points="324,210 865,92 865,368 324,240" fill="url(#beamOuterGrad)" opacity="0.65" />
          {/* Bright Inner Core Ray */}
          <polygon points="324,217 810,165 810,295 324,233" fill="url(#beamCoreGrad)" />

          {/* Subtle Light Streaking Lines */}
          <line x1="328" y1="214" x2="835" y2="75" stroke="#FFF8DC" strokeOpacity="0.22" strokeWidth="1.5" />
          <line x1="328" y1="225" x2="855" y2="225" stroke="#FFF8DC" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="328" y1="236" x2="835" y2="380" stroke="#FFF8DC" strokeOpacity="0.18" strokeWidth="1.5" />
        </g>

        {/* Floating Golden Dust Motes Inside Beam */}
        {dustMotes.map((mote, i) => (
          <circle
            key={i}
            cx={mote.cx}
            cy={mote.cy}
            r={mote.r}
            fill="#FFF5C4"
            style={{
              animation: `proj-mote-drift ${mote.dur} ease-in-out ${mote.delay} infinite`,
              animationPlayState: playState,
            }}
          />
        ))}

        {/* === FLOOR SHADOW === */}
        <ellipse cx="185" cy="472" rx="115" ry="13" fill="#000000" fillOpacity="0.32" />

        {/* === 3-LEGGED VINTAGE BRASS TRIPOD === */}
        {/* Back Center Leg */}
        <path d="M 186 324 L 198 324 L 222 458 L 210 460 Z" fill="#3B2B08" stroke="#1C1812" strokeWidth="1.5" />
        {/* Front Left Leg */}
        <path d="M 152 324 L 166 324 L 116 470 L 100 468 Z" fill="url(#projTripodLeg)" stroke="#3B2B08" strokeWidth="2" />
        {/* Front Right Leg */}
        <path d="M 212 324 L 226 324 L 272 470 L 256 472 Z" fill="url(#projTripodLeg)" stroke="#3B2B08" strokeWidth="2" />

        {/* Tripod Leg Brass Clamps & Spreader Bar */}
        <rect x="128" y="388" width="22" height="10" rx="2" fill="#D4AF37" stroke="#3B2B08" strokeWidth="1.5" transform="rotate(18 139 393)" />
        <rect x="228" y="388" width="22" height="10" rx="2" fill="#D4AF37" stroke="#3B2B08" strokeWidth="1.5" transform="rotate(-16 239 393)" />
        <line x1="138" y1="395" x2="240" y2="395" stroke="#8E6B16" strokeWidth="4" strokeLinecap="round" />
        <circle cx="192" cy="395" r="5" fill="#FBE7A1" stroke="#4A3608" strokeWidth="1.5" />

        {/* Rubber-Tipped Brass Feet */}
        <ellipse cx="108" cy="470" rx="9" ry="4" fill="#18181F" stroke="#D4AF37" strokeWidth="1.5" />
        <ellipse cx="216" cy="460" rx="8" ry="3.5" fill="#18181F" stroke="#8E6B16" strokeWidth="1.5" />
        <ellipse cx="264" cy="472" rx="9" ry="4" fill="#18181F" stroke="#D4AF37" strokeWidth="1.5" />

        {/* Tripod Pan/Tilt Cradle Head */}
        <rect x="132" y="310" width="114" height="16" rx="4" fill="url(#projBrassTrim)" stroke="#3B2B08" strokeWidth="2" />
        <circle cx="189" cy="328" r="10" fill="#18181F" stroke="#D4AF37" strokeWidth="2" />
        <line x1="189" y1="328" x2="146" y2="346" stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" />
        <circle cx="144" cy="347" r="5" fill="#FFF2B8" stroke="#4A3608" strokeWidth="1.5" />

        {/* === VINTAGE PROJECTOR BODY === */}
        {/* Rear Lamp House Chimney & Exhaust Cap */}
        <rect x="64" y="198" width="46" height="92" rx="6" fill="#141419" stroke="#8E6B16" strokeWidth="2.5" />
        <rect x="74" y="176" width="26" height="24" rx="3" fill="url(#projBrassTrim)" stroke="#3B2B08" strokeWidth="2" />
        <path d="M 68 176 L 106 176 L 98 164 L 76 164 Z" fill="#D4AF37" stroke="#3B2B08" strokeWidth="2" />

        {/* Warm Lamp Glow Through Cooling Vents */}
        <ellipse
          cx="87"
          cy="244"
          rx="18"
          ry="34"
          fill="url(#lampHouseGlow)"
          style={{
            animation: `proj-lamp-pulse ${Math.max(0.8, 2 / speed)}s ease-in-out infinite`,
            animationPlayState: playState,
          }}
        />
        {[214, 226, 238, 250, 262, 274].map((y) => (
          <line key={y} x1="72" y1={y} x2="102" y2={y} stroke="#F5D061" strokeOpacity="0.65" strokeWidth="2.5" strokeLinecap="round" />
        ))}

        {/* Main 3D Cast-Iron & Brass Housing */}
        <rect x="108" y="168" width="166" height="142" rx="10" fill="url(#projBrassBody)" stroke="url(#projBrassTrim)" strokeWidth="3.5" />
        {/* Inner Side Inspection Door */}
        <rect x="122" y="184" width="124" height="108" rx="6" fill="#171513" stroke="#8E6B16" strokeWidth="2" />
        {/* Brass Hinges & Latch */}
        <rect x="119" y="200" width="6" height="14" rx="1.5" fill="#D4AF37" />
        <rect x="119" y="262" width="6" height="14" rx="1.5" fill="#D4AF37" />
        <rect x="242" y="230" width="8" height="16" rx="2" fill="#FBE7A1" stroke="#4A3608" strokeWidth="1" />

        {/* Top Carry Handle */}
        <path d="M 164 168 L 164 152 C 164 146, 214 146, 214 152 L 214 168" stroke="url(#projBrassTrim)" strokeWidth="5" strokeLinecap="round" />

        {/* Corner Brass Rivets */}
        {[
          [116, 176],
          [266, 176],
          [116, 302],
          [266, 302],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#FFF2B8" stroke="#4A3608" strokeWidth="1" />
        ))}

        {/* Side Mechanical Gears, Guide Rollers & Crank Handle */}
        <circle cx="152" cy="220" r="14" fill="#2A2110" stroke="#D4AF37" strokeWidth="2.5" />
        <circle cx="152" cy="220" r="5" fill="#FFF2B8" />
        <circle cx="192" cy="260" r="18" fill="#2A2110" stroke="#D4AF37" strokeWidth="2.5" />
        <circle cx="192" cy="260" r="7" fill="#0B0B0E" stroke="#FBE7A1" strokeWidth="1.5" />
        <circle cx="225" cy="214" r="10" fill="#2A2110" stroke="#D4AF37" strokeWidth="2" />

        {/* === TELESCOPING BRASS PROJECTION LENS === */}
        <rect x="274" y="202" width="20" height="46" rx="3" fill="url(#projLensBarrel)" stroke="#3B2B08" strokeWidth="2" />
        {/* Knurled Focus Ring */}
        <rect x="294" y="198" width="12" height="54" rx="2" fill="#8E6B16" stroke="#FBE7A1" strokeWidth="1.5" />
        {[204, 212, 220, 228, 236, 244].map((y) => (
          <line key={y} x1="295" y1={y} x2="305" y2={y} stroke="#3B2B08" strokeWidth="1.5" />
        ))}
        {/* Front Lens Hood */}
        <path d="M 306 200 L 326 194 L 326 256 L 306 250 Z" fill="url(#projLensBarrel)" stroke="#3B2B08" strokeWidth="2" />
        {/* Glowing Optics */}
        <ellipse cx="326" cy="225" rx="6" ry="28" fill="url(#projLensGlass)" stroke="#FFF2B8" strokeWidth="1.5" />

        {/* === REEL ARMS & ANIMATED FILM PATH === */}
        {/* Left & Right Brass Reel Arms */}
        <path d="M 148 168 L 122 108" stroke="url(#projBrassTrim)" strokeWidth="10" strokeLinecap="round" />
        <path d="M 218 168 L 244 96" stroke="url(#projBrassTrim)" strokeWidth="10" strokeLinecap="round" />
        {/* Top Film Pedestal Blocks */}
        <rect x="136" y="152" width="24" height="16" rx="2" fill="url(#projBrassTrim)" stroke="#3B2B08" strokeWidth="2" />
        <rect x="206" y="152" width="24" height="16" rx="2" fill="url(#projBrassTrim)" stroke="#3B2B08" strokeWidth="2" />

        {/* Animated Filmstrip Threading Between Reels & Projector */}
        <path
          d="M 86 120 C 78 158, 128 178, 152 206 L 192 244 L 225 204 C 248 176, 286 150, 278 108"
          stroke="#141419"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 86 120 C 78 158, 128 178, 152 206 L 192 244 L 225 204 C 248 176, 286 150, 278 108"
          stroke="#FBE7A1"
          strokeWidth="4.5"
          strokeDasharray="6 6"
          strokeLinecap="round"
          style={{
            animation: `proj-film-thread ${durationSec * 0.7}s linear infinite`,
            animationPlayState: playState,
          }}
        />

        {/* === LEFT SUPPLY REEL (114, 102) === */}
        <g>
          <circle cx="114" cy="102" r="54" fill="#0E0E13" stroke="#4A3608" strokeWidth="2.5" />
          <circle cx="114" cy="102" r="46" fill="none" stroke="#252530" strokeWidth="3" />
          <circle cx="114" cy="102" r="54" fill="url(#projReelGold)" fillOpacity="0.9" stroke="#3B2B08" strokeWidth="2.5" />
          <g
            style={{
              transformOrigin: '114px 102px',
              animation: `proj-reel-spin ${durationSec}s linear infinite`,
              animationPlayState: playState,
            }}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M 106 76 L 100 58 A 44 44 0 0 1 128 58 L 122 76 A 26 26 0 0 0 106 76 Z"
                fill="#111116"
                stroke="#3B2B08"
                strokeWidth="1.5"
                transform={`rotate(${deg} 114 102)`}
              />
            ))}
          </g>
          <circle cx="114" cy="102" r="14" fill="#3B2B08" stroke="#FFF2B8" strokeWidth="2" />
          <circle cx="114" cy="102" r="5" fill="#0B0B0E" stroke="#D4AF37" strokeWidth="1.5" />
        </g>

        {/* === RIGHT TAKE-UP REEL (246, 92) === */}
        <g>
          <circle cx="246" cy="92" r="58" fill="url(#projReelGold)" stroke="#3B2B08" strokeWidth="2.5" />
          <g
            style={{
              transformOrigin: '246px 92px',
              animation: `proj-reel-spin ${durationSec}s linear infinite`,
              animationPlayState: playState,
            }}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M 237 64 L 231 44 A 48 48 0 0 1 261 44 L 255 64 A 28 28 0 0 0 237 64 Z"
                fill="#111116"
                stroke="#3B2B08"
                strokeWidth="1.5"
                transform={`rotate(${deg} 246 92)`}
              />
            ))}
          </g>
          <circle cx="246" cy="92" r="15" fill="#3B2B08" stroke="#FFF2B8" strokeWidth="2" />
          <circle cx="246" cy="92" r="5.5" fill="#0B0B0E" stroke="#D4AF37" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
