import { cn } from '@/lib/utils';

export type ProjectorLoaderVariant =
	| 'projector'
	| 'reel'
	| 'clapper'
	| 'countdown';

interface ProjectorLoaderProps {
	variant?: ProjectorLoaderVariant;
	size?: number;
	label?: string;
	className?: string;
}

export default function ProjectorLoader({
	variant = 'projector',
	size = 140,
	label = 'Loading...',
	className,
}: ProjectorLoaderProps) {
	return (
		<div
			role="status"
			aria-label={label}
			className={cn('inline-flex flex-col items-center gap-3', className)}>
			{variant === 'projector' && <ProjectorSvg size={size} />}
			{variant === 'reel' && <ReelSvg size={size} />}
			{variant === 'clapper' && <ClapperSvg size={size} />}
			{variant === 'countdown' && <CountdownSvg size={size} />}

			{label && (
				<span className="text-xs font-medium tracking-wider text-gray-500 uppercase">
					{label}
				</span>
			)}
		</div>
	);
}

function ProjectorSvg({ size }: { size: number }) {
	return (
		<svg
			width={size}
			height={Math.round(size * 0.78)}
			viewBox="0 0 220 172"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className="overflow-visible">
			<defs>
				<linearGradient id="beamGradient" x1="0%" y1="50%" x2="100%" y2="50%">
					<stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
					<stop offset="65%" stopColor="#FCD34D" stopOpacity="0.22" />
					<stop offset="100%" stopColor="#FCD34D" stopOpacity="0" />
				</linearGradient>
				<linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stopColor="#2A3F6E" />
					<stop offset="100%" stopColor="#14223E" />
				</linearGradient>
			</defs>

			{/* Flickering projector light beam */}
			<polygon points="154,100 218,72 218,144 154,116" fill="url(#beamGradient)">
				<animate
					attributeName="opacity"
					values="0.55;0.95;0.65;1;0.6;0.55"
					dur="1.4s"
					repeatCount="indefinite"
				/>
			</polygon>

			{/* Film strip connecting the two reels */}
			<path
				d="M 48 68 Q 84 80 118 68"
				stroke="#111827"
				strokeWidth="6"
				strokeLinecap="round"
				fill="none"
			/>
			<path
				d="M 48 68 Q 84 80 118 68"
				stroke="#E5E7EB"
				strokeWidth="2"
				strokeDasharray="4 4"
				strokeLinecap="round"
				fill="none">
				<animate
					attributeName="stroke-dashoffset"
					from="0"
					to="-16"
					dur="0.6s"
					repeatCount="indefinite"
				/>
			</path>

			{/* Left Film Reel (larger) */}
			<g>
				<animateTransform
					attributeName="transform"
					type="rotate"
					from="0 52 46"
					to="360 52 46"
					dur="2.4s"
					repeatCount="indefinite"
				/>
				<circle cx="52" cy="46" r="32" fill="#1F2937" stroke="#D97706" strokeWidth="3" />
				<circle cx="52" cy="46" r="24" fill="#111827" />
				<circle cx="52" cy="29" r="5.5" fill="#F9FAFB" />
				<circle cx="68" cy="41" r="5.5" fill="#F9FAFB" />
				<circle cx="62" cy="60" r="5.5" fill="#F9FAFB" />
				<circle cx="42" cy="60" r="5.5" fill="#F9FAFB" />
				<circle cx="36" cy="41" r="5.5" fill="#F9FAFB" />
				<circle cx="52" cy="46" r="6" fill="#F59E0B" />
				<circle cx="52" cy="46" r="2.5" fill="#111827" />
			</g>

			{/* Right Film Reel (smaller) */}
			<g>
				<animateTransform
					attributeName="transform"
					type="rotate"
					from="0 118 52"
					to="360 118 52"
					dur="1.8s"
					repeatCount="indefinite"
				/>
				<circle cx="118" cy="52" r="25" fill="#1F2937" stroke="#D97706" strokeWidth="3" />
				<circle cx="118" cy="52" r="18" fill="#111827" />
				<circle cx="118" cy="39" r="4.2" fill="#F9FAFB" />
				<circle cx="130" cy="48" r="4.2" fill="#F9FAFB" />
				<circle cx="125" cy="62" r="4.2" fill="#F9FAFB" />
				<circle cx="111" cy="62" r="4.2" fill="#F9FAFB" />
				<circle cx="106" cy="48" r="4.2" fill="#F9FAFB" />
				<circle cx="118" cy="52" r="5" fill="#F59E0B" />
				<circle cx="118" cy="52" r="2" fill="#111827" />
			</g>

			{/* Projector Main Housing */}
			<rect
				x="38"
				y="78"
				width="96"
				height="56"
				rx="8"
				fill="url(#bodyGradient)"
				stroke="#0F172A"
				strokeWidth="2.5"
			/>
			<rect x="64" y="72" width="44" height="6" rx="3" fill="#D97706" />

			{/* Side film-gate panel & glowing lamp window */}
			<rect
				x="50"
				y="90"
				width="52"
				height="32"
				rx="4"
				fill="#0F172A"
				stroke="#475569"
				strokeWidth="1.5"
			/>
			<circle cx="64" cy="106" r="6" fill="#F59E0B">
				<animate
					attributeName="opacity"
					values="0.7;1;0.75;1;0.7"
					dur="1.4s"
					repeatCount="indefinite"
				/>
			</circle>
			<rect x="76" y="99" width="18" height="4" rx="2" fill="#64748B" />
			<rect x="76" y="108" width="14" height="4" rx="2" fill="#64748B" />

			{/* Lens Barrel */}
			<rect x="134" y="95" width="14" height="26" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="2" />
			<polygon
				points="148,93 158,88 158,128 148,123"
				fill="#1E293B"
				stroke="#0F172A"
				strokeWidth="2"
			/>
			<line x1="158" y1="90" x2="158" y2="126" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />

			{/* Vintage Tripod / Stand */}
			<rect x="68" y="134" width="36" height="6" rx="2" fill="#475569" />
			<line x1="76" y1="140" x2="54" y2="164" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
			<line x1="86" y1="140" x2="86" y2="166" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
			<line x1="96" y1="140" x2="118" y2="164" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
		</svg>
	);
}

function ReelSvg({ size }: { size: number }) {
	return (
		<svg
			width={size}
			height={Math.round(size * 0.78)}
			viewBox="0 0 220 172"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className="overflow-visible">
			<defs>
				<clipPath id="filmStripClip">
					<rect x="26" y="116" width="168" height="28" rx="3" />
				</clipPath>
			</defs>

			{/* Unspooling film strip */}
			<rect x="24" y="114" width="172" height="32" rx="4" fill="#14223E" stroke="#0F172A" strokeWidth="2" />

			{/* Moving film frames clipped neatly inside the strip */}
			<g clipPath="url(#filmStripClip)">
				<g>
					<animateTransform
						attributeName="transform"
						type="translate"
						from="0 0"
						to="-48 0"
						dur="1.2s"
						repeatCount="indefinite"
					/>
					<rect x="32" y="122" width="16" height="16" rx="2" fill="#FDE68A" opacity="0.85" />
					<rect x="56" y="122" width="16" height="16" rx="2" fill="#F59E0B" opacity="0.7" />
					<rect x="80" y="122" width="16" height="16" rx="2" fill="#FDE68A" opacity="0.85" />
					<rect x="104" y="122" width="16" height="16" rx="2" fill="#F59E0B" opacity="0.7" />
					<rect x="128" y="122" width="16" height="16" rx="2" fill="#FDE68A" opacity="0.85" />
					<rect x="152" y="122" width="16" height="16" rx="2" fill="#F59E0B" opacity="0.7" />
					<rect x="176" y="122" width="16" height="16" rx="2" fill="#FDE68A" opacity="0.85" />
					<rect x="200" y="122" width="16" height="16" rx="2" fill="#F59E0B" opacity="0.7" />
					<rect x="224" y="122" width="16" height="16" rx="2" fill="#FDE68A" opacity="0.85" />
				</g>
			</g>

			{/* Sprocket holes */}
			<line
				x1="28"
				y1="118"
				x2="192"
				y2="118"
				stroke="#E5E7EB"
				strokeWidth="2"
				strokeDasharray="4 6"
				strokeLinecap="round">
				<animate attributeName="stroke-dashoffset" from="0" to="-20" dur="0.6s" repeatCount="indefinite" />
			</line>
			<line
				x1="28"
				y1="142"
				x2="192"
				y2="142"
				stroke="#E5E7EB"
				strokeWidth="2"
				strokeDasharray="4 6"
				strokeLinecap="round">
				<animate attributeName="stroke-dashoffset" from="0" to="-20" dur="0.6s" repeatCount="indefinite" />
			</line>

			{/* Large Spinning Film Reel */}
			<g>
				<animateTransform
					attributeName="transform"
					type="rotate"
					from="0 110 66"
					to="360 110 66"
					dur="2.2s"
					repeatCount="indefinite"
				/>
				<circle cx="110" cy="66" r="48" fill="#1F2937" stroke="#D97706" strokeWidth="4" />
				<circle cx="110" cy="66" r="38" fill="#14223E" />
				<circle cx="110" cy="40" r="8" fill="#F9FAFB" />
				<circle cx="135" cy="58" r="8" fill="#F9FAFB" />
				<circle cx="125" cy="87" r="8" fill="#F9FAFB" />
				<circle cx="95" cy="87" r="8" fill="#F9FAFB" />
				<circle cx="85" cy="58" r="8" fill="#F9FAFB" />
				<circle cx="110" cy="66" r="10" fill="#F59E0B" />
				<circle cx="110" cy="66" r="4" fill="#111827" />
			</g>
		</svg>
	);
}

function ClapperSvg({ size }: { size: number }) {
	return (
		<svg
			width={size}
			height={Math.round(size * 0.78)}
			viewBox="0 0 220 172"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className="overflow-visible">
			{/* Subtle golden glow behind clapper */}
			<circle cx="110" cy="96" r="56" fill="#FDE68A" opacity="0.25">
				<animate attributeName="opacity" values="0.15;0.35;0.15" dur="1.6s" repeatCount="indefinite" />
			</circle>

			{/* Clapperboard Base */}
			<rect x="44" y="68" width="132" height="82" rx="8" fill="#14223E" stroke="#0F172A" strokeWidth="3" />
			{/* Slate lines */}
			<line x1="58" y1="92" x2="162" y2="92" stroke="#475569" strokeWidth="2" />
			<line x1="58" y1="114" x2="162" y2="114" stroke="#475569" strokeWidth="2" />
			<line x1="110" y1="92" x2="110" y2="136" stroke="#475569" strokeWidth="2" />
			{/* Gold accents */}
			<rect x="58" y="76" width="46" height="8" rx="2" fill="#F59E0B" />
			<rect x="112" y="76" width="24" height="8" rx="2" fill="#FDE68A" opacity="0.8" />

			{/* Animated Top Clapper Arm */}
			<g>
				<animateTransform
					attributeName="transform"
					type="rotate"
					values="0 46 68;-24 46 68;0 46 68;0 46 68"
					keyTimes="0;0.35;0.55;1"
					dur="1.6s"
					repeatCount="indefinite"
				/>
				<rect x="44" y="48" width="132" height="20" rx="4" fill="#1F2937" stroke="#0F172A" strokeWidth="2.5" />
				<polygon points="58,48 72,48 62,68 48,68" fill="#F59E0B" />
				<polygon points="88,48 102,48 92,68 78,68" fill="#F59E0B" />
				<polygon points="118,48 132,48 122,68 108,68" fill="#F59E0B" />
				<polygon points="148,48 162,48 152,68 138,68" fill="#F59E0B" />
			</g>

			{/* Hinge */}
			<circle cx="48" cy="68" r="5" fill="#D97706" stroke="#0F172A" strokeWidth="2" />
		</svg>
	);
}

function CountdownSvg({ size }: { size: number }) {
	return (
		<svg
			width={size}
			height={Math.round(size * 0.78)}
			viewBox="0 0 220 172"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className="overflow-visible">
			{/* Film frame border */}
			<rect x="38" y="18" width="144" height="136" rx="10" fill="#14223E" stroke="#D97706" strokeWidth="3" />
			{/* Sprocket ticks */}
			<line x1="46" y1="28" x2="46" y2="144" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 8" opacity="0.7" />
			<line x1="174" y1="28" x2="174" y2="144" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 8" opacity="0.7" />

			{/* Concentric target rings */}
			<circle cx="110" cy="86" r="46" stroke="#FDE68A" strokeWidth="2" opacity="0.85" />
			<circle cx="110" cy="86" r="32" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" />
			{/* Crosshair */}
			<line x1="56" y1="86" x2="164" y2="86" stroke="#FDE68A" strokeWidth="1.5" opacity="0.45" />
			<line x1="110" y1="32" x2="110" y2="140" stroke="#FDE68A" strokeWidth="1.5" opacity="0.45" />

			{/* Sweeping radar / countdown hand */}
			<g>
				<animateTransform
					attributeName="transform"
					type="rotate"
					from="0 110 86"
					to="360 110 86"
					dur="1.4s"
					repeatCount="indefinite"
				/>
				<line x1="110" y1="86" x2="110" y2="40" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
				<path d="M 110 86 L 110 40 A 46 46 0 0 1 142 54 Z" fill="#FDE68A" opacity="0.22" />
			</g>

			{/* Center hub */}
			<circle cx="110" cy="86" r="6" fill="#F59E0B" />
			<circle cx="110" cy="86" r="2.5" fill="#14223E" />
		</svg>
	);
}
