import { PROJECTS_CONTENT, type ProjectId } from "@/data/ghibliStation";

interface FloatingProjectsSectionProps {
	activeProjectId: ProjectId | null;
	onOpenProject: (projectId: ProjectId, originEl: HTMLElement | null) => void;
}

interface FloatingCardMeta {
	id: ProjectId;
	badge: string;
	previewSrc: string;
	previewAlt: string;
	isAvatar?: boolean;
	isDarkContain?: boolean;
}

const FLOATING_CARDS: FloatingCardMeta[] = [
	{
		id: "cesama",
		badge: "01 // SISTEMA WEB",
		previewSrc: "/img/ete_cesama.png",
		previewAlt: "Sistema Cesama",
	},
	{
		id: "tribos",
		badge: "02 // SCI-FI & WEB",
		previewSrc: "/img/gorila3.png",
		previewAlt: "Tribos Ancestrais",
		isDarkContain: true,
	},
	{
		id: "sobre",
		badge: "03 // O AUTOR",
		previewSrc: "/img/perfil.png",
		previewAlt: "Andrei Barbuto",
		isAvatar: true,
	},
];

export function FloatingProjectsSection({
	activeProjectId,
	onOpenProject,
}: FloatingProjectsSectionProps) {
	return (
		<section className="universe-projects-section" id="projetos" aria-label="Projetos">
			{/* Estrelas sutis que ficam mais intensas conforme descemos pelo universo */}
			<div className="universe-nebula-glow" aria-hidden="true" />

			<div className="projects-heading-wrap">
				<h2 className="cloud-signature-name projects-cloud-title">PROJETOS</h2>
				<div className="projects-scroll-line" aria-hidden="true" />
			</div>

			<div className="floating-islands-grid">
				{FLOATING_CARDS.map((card, index) => {
					const data = PROJECTS_CONTENT[card.id];
					const isActive = activeProjectId === card.id;

					return (
						<button
							key={card.id}
							type="button"
							className={`ghibli-floating-island island-float-${index + 1}${isActive ? " is-active" : ""}`}
							onClick={(e) => onOpenProject(card.id, e.currentTarget)}
							aria-label={`Abrir ${data.title}`}
						>
							{/* Aura de nuvem sob a ilha flutuante */}
							<span className="island-cloud-base" aria-hidden="true" />

							<div className="island-card-inner">
								<div className="island-top-row">
									<span className="island-badge">{card.badge}</span>
									<span className="island-open-hint">☁ Abrir</span>
								</div>

								<div
									className={`island-preview-frame${card.isAvatar ? " is-avatar" : ""}${
										card.isDarkContain ? " is-dark-contain" : ""
									}`}
								>
									<img src={card.previewSrc} alt={card.previewAlt} />
								</div>

								<h3 className="island-title">{data.title}</h3>
								<p className="island-desc">{data.description}</p>

								<div className="island-tags">
									{data.tags.slice(0, 4).map((tag) => (
										<span key={tag}>{tag}</span>
									))}
								</div>
							</div>
						</button>
					);
				})}
			</div>
		</section>
	);
}
