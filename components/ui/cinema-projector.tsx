'use client';

import { cn } from '@/lib/utils';

interface CinemaProjectorProps {
  className?: string;
  paused?: boolean;
  speed?: number;
  startupGlitch?: boolean;
  beamKey?: string;
}

export default function CinemaProjector({
  className,
  paused = false,
  speed = 1,
  startupGlitch = false,
  beamKey,
}: CinemaProjectorProps) {
  const durationSec = Math.max(0.8, 3.8 / speed);
  const playState = paused ? 'paused' : 'running';
  const startDelay = startupGlitch ? '0.5s' : '0s';

  return (
    <div className={cn('relative w-full max-w-5xl select-none', className)}>
      <style>{`
        @keyframes cp-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes cp-flicker {
          0%, 100% { opacity: 0.9; }
          40% { opacity: 0.76; }
          70% { opacity: 0.96; }
        }
        @keyframes cp-startup-glitch {
          0%, 29% { opacity: 0; }
          36% { opacity: 0.72; }
          46% { opacity: 0.08; }
          58% { opacity: 0.9; }
          68% { opacity: 0.2; }
          82% { opacity: 0.96; }
          90% { opacity: 0.55; }
          100% { opacity: 1; }
        }
        @keyframes cp-body-wake {
          0%, 29% { opacity: 0.28; }
          36% { opacity: 0.78; }
          46% { opacity: 0.42; }
          58% { opacity: 0.92; }
          68% { opacity: 0.58; }
          100% { opacity: 1; }
        }
        @keyframes cp-switch-blink {
          0% { opacity: 0.9; }
          18% { opacity: 0.1; }
          35% { opacity: 0.88; }
          52% { opacity: 0.18; }
          72% { opacity: 0.95; }
          100% { opacity: 0.9; }
        }
      `}</style>

      <svg
        viewBox="0 0 920 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_24px_55px_rgba(212,175,55,0.16)]"
        role="img"
        aria-label="Classic 2D gold and slate cinema projector on tripod throwing light">
        <defs>
          <linearGradient id="cpGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5C4" />
            <stop offset="38%" stopColor="#D4AF37" />
            <stop offset="80%" stopColor="#8E6B16" />
            <stop offset="100%" stopColor="#4A3608" />
          </linearGradient>

          <linearGradient id="cpSteel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7A7A8A" />
            <stop offset="50%" stopColor="#525260" />
            <stop offset="100%" stopColor="#2E2E38" />
          </linearGradient>

          <linearGradient id="cpBody" x1="120" y1="185" x2="290" y2="275" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#646474" />
            <stop offset="55%" stopColor="#42424E" />
            <stop offset="100%" stopColor="#262630" />
          </linearGradient>

          <radialGradient id="cpLensOptic" cx="38%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FFF2B8" />
            <stop offset="75%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#4A3608" />
          </radialGradient>

          <radialGradient id="cpBackGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.3" />
            <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="cpBeamSoft" x1="322" y1="224" x2="900" y2="224" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF9E2" stopOpacity="0.62" />
            <stop offset="25%" stopColor="#F5D061" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>

          <filter id="cpBeamBlur" x="-10%" y="-30%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* Projector Body + Tripod + Reels (dimly visible at 0.28 during 1.5s startup, then brightens) */}
        <g
          style={{
            animation: startupGlitch
              ? `cp-body-wake 1.7s ease-out 0s 1 normal forwards ${playState}`
              : 'none',
          }}>
          {/* Soft Ambient Backlight Behind Projector (only appears when beam turns on) */}
          <ellipse
            cx="205"
            cy="235"
            rx="190"
            ry="170"
            fill="url(#cpBackGlow)"
            style={{
              animation: startupGlitch
                ? `cp-startup-glitch 1.7s ease-out 0s 1 normal forwards ${playState}`
                : 'none',
            }}
          />

          {/* === SOFT ATMOSPHERIC LIGHT BEAM === */}
          <polygon
            key={beamKey}
            points="324,204 900,25 900,435 324,244"
            fill="url(#cpBeamSoft)"
            filter="url(#cpBeamBlur)"
            style={{
              animation: beamKey
                ? `cp-switch-blink 0.55s ease-out 0s 1 normal forwards ${playState}, cp-flicker ${Math.max(0.7, 2.2 / speed)}s ease-in-out 0.55s infinite normal none ${playState}`
                : startupGlitch
                  ? `cp-startup-glitch 1.7s ease-out 0s 1 normal forwards ${playState}, cp-flicker ${Math.max(0.7, 2.2 / speed)}s ease-in-out 1.7s infinite normal none ${playState}`
                  : `cp-flicker ${Math.max(0.7, 2.2 / speed)}s ease-in-out 0s infinite normal none ${playState}`,
            }}
          />

          {/* === CENTRAL 3-LEGGED TELESCOPING TRIPOD === */}
          {/* Tripod Pan/Tilt Mount Hub */}
          <rect x="184" y="264" width="38" height="14" rx="3" fill="url(#cpSteel)" />
          <path d="M 192 278 L 214 278 L 222 298 L 184 298 Z" fill="#3A3A46" />
          <circle cx="203" cy="288" r="5" fill="#D4AF37" />

          {/* Center-Back Telescoping Leg */}
          <path d="M 199 298 L 207 298 L 205 408 L 201 408 Z" fill="#383844" />
          <path d="M 201 408 L 205 408 L 203 498 Z" fill="#5A5A68" />

          {/* Left Telescoping Leg */}
          <path d="M 186 296 L 196 298 L 164 408 L 154 405 Z" fill="url(#cpSteel)" />
          <rect x="152" y="402" width="14" height="7" rx="2" fill="#D4AF37" transform="rotate(16 159 405)" />
          <path d="M 155 408 L 162 410 L 138 494 Z" fill="#7A7A8A" />

          {/* Right Telescoping Leg */}
          <path d="M 210 298 L 220 296 L 252 405 L 242 408 Z" fill="url(#cpSteel)" />
          <rect x="240" y="402" width="14" height="7" rx="2" fill="#D4AF37" transform="rotate(-16 247 405)" />
          <path d="M 244 410 L 251 408 L 268 494 Z" fill="#7A7A8A" />

          {/* === COMPACT HORIZONTAL PROJECTOR BODY === */}
          {/* Top Carry Handle */}
          <path d="M 178 190 L 178 176 L 222 176 L 222 190" stroke="#5C5C6C" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Main Horizontal Body */}
          <rect x="134" y="190" width="150" height="76" rx="12" fill="url(#cpBody)" />
          {/* Inner Side Plate */}
          <rect x="146" y="200" width="126" height="56" rx="6" fill="#2A2A34" />
          {/* Side Ventilation Slots */}
          <rect x="154" y="208" width="54" height="6" rx="2" fill="#646474" />
          <rect x="154" y="220" width="54" height="6" rx="2" fill="#646474" />
          {/* Vertical Cooling Slits */}
          <rect x="218" y="206" width="6" height="22" rx="2" fill="#646474" />
          <rect x="230" y="206" width="6" height="22" rx="2" fill="#646474" />
          {/* 3 Small Control Knobs */}
          <circle cx="222" cy="244" r="4" fill="#8A8A9A" />
          <circle cx="236" cy="244" r="4" fill="#8A8A9A" />
          <circle cx="250" cy="244" r="4" fill="#8A8A9A" />
          {/* Upper Film Indicator Dial */}
          <circle cx="254" cy="215" r="7" fill="#4A4A58" />
          <circle cx="254" cy="215" r="3" fill="#D4AF37" />

          {/* Flared Conical Projection Lens (Front-Right) */}
          <rect x="284" y="212" width="16" height="26" rx="3" fill="#3E3E4C" />
          <path d="M 300 212 L 324 202 L 324 248 L 300 238 Z" fill="url(#cpSteel)" />
          <ellipse cx="324" cy="225" rx="5.5" ry="23" fill="url(#cpLensOptic)" />

          {/* === REEL ARMS === */}
          {/* Rear-Left Small Reel Arm */}
          <path d="M 148 194 L 106 164" stroke="#4A4A58" strokeWidth="10" strokeLinecap="round" />
          {/* Front-Right Huge Reel Arm */}
          <path d="M 244 190 L 236 122" stroke="#4A4A58" strokeWidth="12" strokeLinecap="round" />

          {/* === SMALL REAR REEL (LEFT, cx=98, cy=156, r=42) === */}
          <g>
            <circle cx="98" cy="156" r="42" fill="url(#cpGold)" />
            <circle cx="98" cy="156" r="38" fill="none" stroke="#FFF5C4" strokeOpacity="0.6" strokeWidth="1.2" />
            <g
              style={{
                transformOrigin: '98px 156px',
                animation: `cp-spin ${durationSec}s linear ${startDelay} infinite normal none ${playState}`,
              }}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <circle
                  key={deg}
                  cx="98"
                  cy="130"
                  r="7.5"
                  fill="#111116"
                  transform={`rotate(${deg} 98 156)`}
                />
              ))}
            </g>
            <circle cx="98" cy="156" r="11" fill="#2A1F05" stroke="#FFF2B8" strokeWidth="1.5" />
            <circle cx="98" cy="156" r="4" fill="#0B0B0E" />
          </g>

          {/* === HUGE FRONT REEL (TOP-RIGHT, cx=234, cy=104, r=68) === */}
          <g>
            <circle cx="234" cy="104" r="68" fill="url(#cpGold)" />
            <circle cx="234" cy="104" r="63" fill="none" stroke="#FFF5C4" strokeOpacity="0.65" strokeWidth="1.5" />
            <g
              style={{
                transformOrigin: '234px 104px',
                animation: `cp-spin ${durationSec}s linear ${startDelay} infinite normal none ${playState}`,
              }}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <path
                  key={deg}
                  d="M 224 72 L 216 49 A 56 56 0 0 1 252 49 L 244 72 A 30 30 0 0 0 224 72 Z"
                  fill="#111116"
                  transform={`rotate(${deg} 234 104)`}
                />
              ))}
            </g>
            <circle cx="234" cy="104" r="18" fill="#2A1F05" stroke="#FFF2B8" strokeWidth="2" />
            <circle cx="234" cy="104" r="6.5" fill="#0B0B0E" stroke="#D4AF37" strokeWidth="1.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}
