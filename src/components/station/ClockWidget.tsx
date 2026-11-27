import type { RefObject } from "react";
import type { LunarPhaseInfo } from "@/lib/astronomy";

interface ClockWidgetProps {
	widgetRef: RefObject<HTMLElement>;
	periodLabel: string;
	digitalTime: string;
	isDrawerOpen: boolean;
	lunarPhase: LunarPhaseInfo;
	scrubberMinutes: number;
	isSyncedWithPC: boolean;
	onToggleDrawer: () => void;
	onScrubTime: (minutes: number) => void;
	onSyncWithPC: () => void;
}

export function ClockWidget({
	widgetRef,
	periodLabel,
	digitalTime,
	isDrawerOpen,
	lunarPhase,
	scrubberMinutes,
	isSyncedWithPC,
	onToggleDrawer,
	onScrubTime,
	onSyncWithPC,
}: ClockWidgetProps) {
	return (
		<aside className="ghibli-clock-widget" ref={widgetRef} aria-label="Relógio e Controle do Céu">
			<div className="clock-header-bar">
				<button
					type="button"
					className="clock-minimal-trigger"
					onClick={onToggleDrawer}
					title="Clique para alterar o horário do dia"
				>
					<span className="clock-poetic-phrase">{periodLabel}</span>
					<span className="clock-ghibli-time">{digitalTime}</span>
				</button>

				<button
					type="button"
					className={`clock-config-btn${isDrawerOpen ? " is-active" : ""}`}
					onClick={onToggleDrawer}
					aria-label="Configurações do horário"
					title="Configurações do horário"
				>
					<svg
						viewBox="0 0 24 24"
						width="18"
						height="18"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="3" />
						<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
					</svg>
				</button>
			</div>

			<div
				className={`clock-drawer${isDrawerOpen ? " is-open" : ""}`}
				aria-hidden={String(!isDrawerOpen) as "true" | "false"}
			>
				<div className="drawer-moon-row">
					<span className="moon-phase-icon">{lunarPhase.emoji}</span>
					<span className="moon-phase-name">{lunarPhase.name}</span>
				</div>

				<label className="drawer-slider-label" htmlFor="timeScrubber">
					Viajar no tempo (24h):
				</label>
				<div className="clock-slider-row">
					<input
						type="range"
						id="timeScrubber"
						className="time-scrubber"
						min={0}
						max={1439}
						step={1}
						value={scrubberMinutes}
						onChange={(e) => onScrubTime(Number(e.target.value))}
						aria-label="Explorar horário do dia"
					/>
				</div>

				<button
					type="button"
					className={`clock-sync-btn${isSyncedWithPC ? " is-synced" : ""}`}
					onClick={onSyncWithPC}
				>
					{isSyncedWithPC ? "● Sincronizado com o PC" : "↺ Voltar ao horário do PC"}
				</button>
			</div>
		</aside>
	);
}
