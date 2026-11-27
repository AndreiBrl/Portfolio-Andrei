"use client";

import gsap from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectId } from "@/data/ghibliStation";
import {
	type LunarPhaseInfo,
	buildMoonSvgPath,
	computeSkyAtmosphere,
	getPoeticPeriodPhrase,
	getRealLunarPhase,
} from "@/lib/astronomy";
import { ClockWidget } from "./ClockWidget";
import { CloudModal } from "./CloudModal";
import { FloatingProjectsSection } from "./FloatingProjectsSection";
import { SkyCanvas } from "./SkyCanvas";
import { SkyIdentity } from "./SkyIdentity";

export function GhibliStationExperience() {
	const starsFieldRef = useRef<HTMLDivElement>(null);
	const sunRef = useRef<HTMLDivElement>(null);
	const moonRef = useRef<HTMLDivElement>(null);
	const moonLitPathRef = useRef<SVGPathElement>(null);
	const clockWidgetRef = useRef<HTMLElement>(null);

	const cloudOverlayRef = useRef<HTMLDivElement>(null);
	const cloudDialogRef = useRef<HTMLDivElement>(null);

	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [isSyncedWithPC, setIsSyncedWithPC] = useState(true);
	const [scrubberMinutes, setScrubberMinutes] = useState(12 * 60);
	const [digitalTime, setDigitalTime] = useState("12:00");
	const [periodLabel, setPeriodLabel] = useState("Tarde na estação");
	const [lunarPhase, setLunarPhase] = useState<LunarPhaseInfo>(() => getRealLunarPhase(new Date()));

	const [activeProjectId, setActiveProjectId] = useState<ProjectId | null>(null);
	const [isCloudOpen, setIsCloudOpen] = useState(false);

	const stateRef = useRef({
		isCloudOpen: false,
		isSyncedWithPC: true,
	});

	useEffect(() => {
		stateRef.current.isCloudOpen = isCloudOpen;
	}, [isCloudOpen]);

	useEffect(() => {
		stateRef.current.isSyncedWithPC = isSyncedWithPC;
	}, [isSyncedWithPC]);

	const updateSkyAndCelestialBodies = useCallback((decimalHour: number) => {
		const rootStyle = document.documentElement.style;
		const h = Math.floor(decimalHour) % 24;
		const m = Math.floor((decimalHour - Math.floor(decimalHour)) * 60);

		setDigitalTime(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
		setPeriodLabel(getPoeticPeriodPhrase(decimalHour));

		if (stateRef.current.isSyncedWithPC) {
			setScrubberMinutes(h * 60 + m);
		}

		const atm = computeSkyAtmosphere(decimalHour);
		rootStyle.setProperty("--sky-zenith", atm.zenith);
		rootStyle.setProperty("--sky-mid", atm.mid);
		rootStyle.setProperty("--sky-horizon", atm.horizon);
		rootStyle.setProperty("--ocean-deep", atm.oceanDeep);
		rootStyle.setProperty("--ocean-surface", atm.oceanSurface);
		rootStyle.setProperty("--cumulus-body", atm.cloudBody);
		rootStyle.setProperty("--cumulus-shade", atm.cloudShade);
		rootStyle.setProperty("--night-opacity", atm.nightOpacity.toFixed(3));
		rootStyle.setProperty("--contrail-opacity", atm.contrailOpacity.toFixed(3));

		const vw = window.innerWidth;
		const vh = window.innerHeight;
		const horizonY = vh * 0.81;
		const zenithY = vh * 0.14;

		const sunEl = sunRef.current;
		if (sunEl) {
			if (decimalHour >= 5.25 && decimalHour <= 18.75) {
				const sunProgress = (decimalHour - 5.5) / 13;
				const clampedSun = Math.max(0, Math.min(1, sunProgress));
				const sunX = vw * (0.88 - clampedSun * 0.76);
				const sunArc = Math.sin(clampedSun * Math.PI);
				const sunY = horizonY - sunArc * (horizonY - zenithY);

				let sunAlpha = 1;
				if (sunProgress < 0.05) sunAlpha = Math.max(0, (sunProgress + 0.02) / 0.07);
				if (sunProgress > 0.95) sunAlpha = Math.max(0, (1.02 - sunProgress) / 0.07);

				sunEl.style.opacity = sunAlpha.toFixed(2);
				sunEl.style.transform = `translate3d(${sunX.toFixed(1)}px, ${sunY.toFixed(1)}px, 0)`;
			} else {
				sunEl.style.opacity = "0";
			}
		}

		const moonEl = moonRef.current;
		if (moonEl) {
			const isNightWindow = decimalHour >= 17.75 || decimalHour <= 6.25;
			if (isNightWindow) {
				const nightHoursSince18 = decimalHour >= 17.75 ? decimalHour - 18 : decimalHour + 6;
				const moonProgress = nightHoursSince18 / 12;
				const clampedMoon = Math.max(0, Math.min(1, moonProgress));
				const moonX = vw * (0.88 - clampedMoon * 0.76);
				const moonArc = Math.sin(clampedMoon * Math.PI);
				const moonY = horizonY - moonArc * (horizonY - zenithY);

				let moonAlpha = 1;
				if (moonProgress < 0.05) moonAlpha = Math.max(0, (moonProgress + 0.02) / 0.07);
				if (moonProgress > 0.95) moonAlpha = Math.max(0, (1.02 - moonProgress) / 0.07);

				moonEl.style.opacity = moonAlpha.toFixed(2);
				moonEl.style.transform = `translate3d(${moonX.toFixed(1)}px, ${moonY.toFixed(1)}px, 0)`;
			} else {
				moonEl.style.opacity = "0";
			}
		}
	}, []);

	useEffect(() => {
		const starsContainer = starsFieldRef.current;
		if (starsContainer && starsContainer.children.length === 0) {
			for (let i = 0; i < 200; i++) {
				const star = document.createElement("div");
				star.className = "star-dot";
				const isBright = i % 7 === 0;
				const size = isBright ? Math.random() * 2.4 + 1.8 : Math.random() * 1.6 + 0.8;
				star.style.width = `${size.toFixed(1)}px`;
				star.style.height = `${size.toFixed(1)}px`;
				star.style.left = `${(Math.random() * 98 + 1).toFixed(2)}%`;
				star.style.top = `${(Math.random() * 98 + 1).toFixed(2)}%`;
				star.style.animationDelay = `${(Math.random() * 4.5).toFixed(2)}s`;
				if (isBright) star.classList.add("is-bright");
				starsContainer.appendChild(star);
			}
		}

		const now = new Date();
		const phase = getRealLunarPhase(now);
		setLunarPhase(phase);
		if (moonLitPathRef.current) {
			moonLitPathRef.current.setAttribute("d", buildMoonSvgPath(phase.phaseRatio));
		}

		const tick = () => {
			if (stateRef.current.isSyncedWithPC) {
				const current = new Date();
				const decHour =
					current.getHours() + current.getMinutes() / 60 + current.getSeconds() / 3600;
				updateSkyAndCelestialBodies(decHour);
			}
		};

		tick();
		const intervalId = setInterval(tick, 1000);
		return () => clearInterval(intervalId);
	}, [updateSkyAndCelestialBodies]);

	useEffect(() => {
		const handleOutsideClick = (e: MouseEvent) => {
			if (clockWidgetRef.current && !clockWidgetRef.current.contains(e.target as Node)) {
				setIsDrawerOpen(false);
			}
		};
		window.addEventListener("click", handleOutsideClick);
		return () => window.removeEventListener("click", handleOutsideClick);
	}, []);

	const handleScrubTime = (minutes: number) => {
		stateRef.current.isSyncedWithPC = false;
		setIsSyncedWithPC(false);
		setScrubberMinutes(minutes);
		updateSkyAndCelestialBodies(minutes / 60);
	};

	const handleSyncWithPC = () => {
		stateRef.current.isSyncedWithPC = true;
		setIsSyncedWithPC(true);
		const now = new Date();
		updateSkyAndCelestialBodies(
			now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600,
		);
	};

	const handleOpenProject = useCallback(
		(projectId: ProjectId, originEl: HTMLElement | null) => {
			stateRef.current.isCloudOpen = true;
			setIsCloudOpen(true);
			setActiveProjectId(projectId);

			const overlayEl = cloudOverlayRef.current;
			const dialogEl = cloudDialogRef.current;
			if (!overlayEl || !dialogEl) return;

			const signRect = originEl?.getBoundingClientRect();
			const startX = signRect
				? signRect.left + signRect.width / 2 - window.innerWidth / 2
				: 0;
			const startY = signRect
				? signRect.top + signRect.height / 2 - window.innerHeight / 2
				: 0;

			gsap.killTweensOf([overlayEl, dialogEl]);
			gsap.to(overlayEl, {
				opacity: 1,
				duration: 0.35,
				ease: "power2.out",
			});

			const isMobileSheet = window.innerWidth <= 768;
			if (isMobileSheet) {
				gsap.fromTo(
					dialogEl,
					{ x: 0, yPercent: 100, y: 0, scale: 1, opacity: 1 },
					{ x: 0, yPercent: 0, y: 0, scale: 1, opacity: 1, duration: 0.46, ease: "power3.out" },
				);
			} else {
				gsap.fromTo(
					dialogEl,
					{
						x: startX * 0.45,
						y: startY * 0.55,
						yPercent: 0,
						scale: 0.22,
						opacity: 0,
					},
					{
						x: 0,
						y: 0,
						yPercent: 0,
						scale: 1,
						opacity: 1,
						duration: 0.72,
						ease: "back.out(1.25)",
					},
				);
			}
		},
		[],
	);

	const handleCloseCloud = useCallback(() => {
		if (!stateRef.current.isCloudOpen) return;
		stateRef.current.isCloudOpen = false;

		const overlayEl = cloudOverlayRef.current;
		const dialogEl = cloudDialogRef.current;
		if (!overlayEl || !dialogEl) {
			setIsCloudOpen(false);
			setActiveProjectId(null);
			return;
		}

		gsap.killTweensOf([overlayEl, dialogEl]);

		const isMobileSheet = window.innerWidth <= 768;
		if (isMobileSheet) {
			gsap.to(dialogEl, {
				yPercent: 100,
				duration: 0.34,
				ease: "power3.in",
			});
		} else {
			gsap.to(dialogEl, {
				y: -30,
				scale: 0.82,
				opacity: 0,
				duration: 0.34,
				ease: "power2.in",
			});
		}

		gsap.to(overlayEl, {
			opacity: 0,
			duration: 0.36,
			ease: "power2.inOut",
			onComplete: () => {
				setIsCloudOpen(false);
				setActiveProjectId(null);
			},
		});
	}, []);

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape" && stateRef.current.isCloudOpen) {
				handleCloseCloud();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [handleCloseCloud]);

	return (
		<main className="ghibli-world">
			{/* Campo de estrelas contínuo que atravessa todo o céu e o universo sem quebras */}
			<div className="stars-field-global" ref={starsFieldRef} aria-hidden="true" />
			<div className="universe-nebula-glow" aria-hidden="true" />

			{/* Primeira Tela: Céu Ghibli Completo (Sol, Lua, Rastros, Gaivotas, Nuvens, Nome e Relógio) */}
			<section className="sky-hero-stage">
				<SkyCanvas
					sunRef={sunRef}
					moonRef={moonRef}
					moonLitPathRef={moonLitPathRef}
				/>

				<SkyIdentity />

				<ClockWidget
					widgetRef={clockWidgetRef}
					periodLabel={periodLabel}
					digitalTime={digitalTime}
					isDrawerOpen={isDrawerOpen}
					lunarPhase={lunarPhase}
					scrubberMinutes={scrubberMinutes}
					isSyncedWithPC={isSyncedWithPC}
					onToggleDrawer={() => setIsDrawerOpen((prev) => !prev)}
					onScrubTime={handleScrubTime}
					onSyncWithPC={handleSyncWithPC}
				/>

				{/* Único título PROJETOS no mesmo estilo do nome, indicando que há mais ao rolar */}
				<a href="#projetos" className="hero-projects-anchor" aria-label="Rolar para projetos">
					<span className="cloud-signature-name hero-projects-title">PROJETOS</span>
					<svg
						viewBox="0 0 24 24"
						width="22"
						height="22"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M6 9l6 6 6-6" />
					</svg>
				</a>
			</section>

			{/* Continuação do Céu descendo para o Universo + Projetos Flutuantes Estilo Ghibli */}
			<FloatingProjectsSection
				activeProjectId={activeProjectId}
				onOpenProject={handleOpenProject}
			/>

			<CloudModal
				overlayRef={cloudOverlayRef}
				dialogRef={cloudDialogRef}
				isOpen={isCloudOpen}
				projectId={activeProjectId}
				onClose={handleCloseCloud}
			/>
		</main>
	);
}
