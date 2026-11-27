import type { RefObject } from "react";

interface SkyCanvasProps {
	sunRef: RefObject<HTMLDivElement>;
	moonRef: RefObject<HTMLDivElement>;
	moonLitPathRef: RefObject<SVGPathElement>;
}

export function SkyCanvas({ sunRef, moonRef, moonLitPathRef }: SkyCanvasProps) {
	return (
		<div className="sky-canvas" aria-hidden="true">
			<div className="celestial-layer">
				<div className="celestial-sun" ref={sunRef}>
					<div className="sun-halo" />
					<div className="sun-core" />
				</div>

				<div className="celestial-moon" ref={moonRef}>
					<div className="moon-halo" />
					<svg className="moon-svg" viewBox="0 0 100 100">
						<title>Lua</title>
						<defs>
							<radialGradient id="moonSurfaceGrad" cx="38%" cy="35%" r="65%">
								<stop offset="0%" stopColor="#FFFDF5" />
								<stop offset="70%" stopColor="#F6EBC1" />
								<stop offset="100%" stopColor="#E5D296" />
							</radialGradient>
							<clipPath id="moonDiskClip">
								<circle cx="50" cy="50" r="42" />
							</clipPath>
						</defs>
						<circle cx="50" cy="50" r="42" fill="rgba(210, 228, 255, 0.12)" />
						<g clipPath="url(#moonDiskClip)">
							<path ref={moonLitPathRef} d="" fill="url(#moonSurfaceGrad)" />
							<circle cx="38" cy="36" r="6.5" fill="rgba(205, 185, 130, 0.28)" />
							<circle cx="62" cy="44" r="9" fill="rgba(205, 185, 130, 0.22)" />
							<circle cx="46" cy="64" r="5" fill="rgba(205, 185, 130, 0.25)" />
						</g>
					</svg>
				</div>
			</div>

			<svg className="sky-contrails" viewBox="0 0 1920 1080" preserveAspectRatio="none">
				<title>Rastros no céu</title>
				<path
					d="M -80,175 Q 680,10 1980,42"
					fill="none"
					stroke="rgba(255, 255, 255, 0.85)"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<path
					d="M -60,330 Q 430,485 1100,500"
					fill="none"
					stroke="rgba(255, 255, 255, 0.68)"
					strokeWidth="1.4"
					strokeLinecap="round"
				/>
				<path
					d="M -40,820 Q 880,780 1890,715"
					fill="none"
					stroke="rgba(255, 255, 255, 0.5)"
					strokeWidth="5"
					strokeLinecap="round"
					strokeDasharray="2 3"
				/>
			</svg>

			<div className="seagulls-flock flock-upper">
				<svg viewBox="0 0 120 70" className="seagull-svg">
					<title>Gaivotas</title>
					<path
						d="M25,18 Q32,8 39,16 Q46,8 53,18"
						fill="none"
						stroke="#fff"
						strokeWidth="2.4"
						strokeLinecap="round"
					/>
					<path
						d="M18,28 Q24,20 30,27 Q36,20 42,28"
						fill="none"
						stroke="#fff"
						strokeWidth="2.2"
						strokeLinecap="round"
					/>
					<path
						d="M48,26 Q53,19 58,25 Q63,19 68,26"
						fill="none"
						stroke="#fff"
						strokeWidth="2"
						strokeLinecap="round"
					/>
					<path
						d="M30,44 Q35,37 40,43 Q45,37 50,44"
						fill="none"
						stroke="#fff"
						strokeWidth="2.1"
						strokeLinecap="round"
					/>
					<path
						d="M6,58 Q11,51 16,57 Q21,51 26,58"
						fill="none"
						stroke="#fff"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</svg>
			</div>

			<div className="seagulls-flock flock-lower">
				<svg viewBox="0 0 100 50" className="seagull-svg">
					<title>Gaivotas</title>
					<path
						d="M10,28 Q16,19 22,26 Q28,19 34,28"
						fill="none"
						stroke="#fff"
						strokeWidth="2.2"
						strokeLinecap="round"
					/>
					<path
						d="M38,20 Q44,12 50,19 Q56,12 62,20"
						fill="none"
						stroke="#fff"
						strokeWidth="2.2"
						strokeLinecap="round"
					/>
					<path
						d="M72,22 Q77,15 82,21 Q87,15 92,22"
						fill="none"
						stroke="#fff"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</svg>
			</div>

			<div className="horizon-cumulus cumulus-right">
				<svg viewBox="0 0 680 460" fill="none">
					<title>Nuvens no horizonte</title>
					<path
						className="cloud-svg-shade"
						d="M680,125 C625,112 565,132 525,175 C445,145 345,172 315,245 C245,232 175,268 155,325 C105,322 70,362 95,402 C135,432 205,425 245,405 C305,452 405,455 465,412 C525,445 605,428 645,382 C662,388 672,380 680,372 Z"
						fill="var(--cumulus-shade, #B8E7FA)"
						opacity="0.78"
					/>
					<path
						className="cloud-svg-body"
						d="M680,95 C615,82 555,105 515,152 C430,118 325,148 295,225 C220,210 145,248 125,310 C70,308 42,355 75,392 C115,418 188,408 232,388 C295,436 398,438 462,394 C525,428 608,410 648,364 C664,370 673,360 680,350 Z"
						fill="var(--cumulus-body, #FFFFFF)"
						opacity="0.96"
					/>
				</svg>
			</div>

			<div className="horizon-cumulus cumulus-left">
				<svg viewBox="0 0 500 320" fill="none">
					<title>Nuvens no horizonte</title>
					<path
						className="cloud-svg-shade"
						d="M0,105 C62,92 122,125 148,165 C205,142 275,165 305,212 C365,195 435,222 442,265 C430,295 375,305 330,285 C285,318 195,318 148,282 C95,308 32,292 0,262 Z"
						fill="var(--cumulus-shade, #B8E7FA)"
						opacity="0.72"
					/>
					<path
						className="cloud-svg-body"
						d="M0,88 C58,76 116,108 142,148 C198,125 268,148 296,194 C355,178 424,204 430,246 C418,274 365,284 322,265 C278,296 190,296 144,262 C92,286 30,270 0,242 Z"
						fill="var(--cumulus-body, #FFFFFF)"
						opacity="0.92"
					/>
				</svg>
			</div>
		</div>
	);
}
