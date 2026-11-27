import { PROJECTS_CONTENT, type ProjectId } from "@/data/ghibliStation";

interface FloatingProjectsSectionProps {
	activeProjectId: ProjectId | null;
	onOpenProject: (projectId: ProjectId, originEl: HTMLElement | null) => void;
}

interface FloatingCardMeta {
	id: ProjectId;
	roman: string;
	category: string;
	previewSrc: string;
	previewAlt: string;
	isAvatar?: boolean;
	isDarkContain?: boolean;
}

const FLOATING_CARDS: FloatingCardMeta[] = [
	{
		id: "cesama",
		roman: "I",
		category: "Sistema Web • Python & Django",
		previewSrc: "/img/ete_cesama.png",
		previewAlt: "Sistema Cesama",
	},
	{
		id: "tribos",
		roman: "II",
		category: "Ficção Científica • Next.js & GSAP",
		previewSrc: "/img/gorila3.png",
		previewAlt: "Tribos Ancestrais",
		isDarkContain: true,
	},
	{
		id: "sobre",
		roman: "III",
		category: "Sobre o Autor • Full-Stack",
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
			<div className="floating-islands-grid">
				{FLOATING_CARDS.map((card) => {
					const data = PROJECTS_CONTENT[card.id];
					const isActive = activeProjectId === card.id;

					return (
						<button
							key={card.id}
							type="button"
							className={`ghibli-arch-card${isActive ? " is-active" : ""}`}
							onClick={(e) => onOpenProject(card.id, e.currentTarget)}
							aria-label={`Abrir ${data.title}`}
						>
							<div className="arch-card-inner-frame">
								{/* Arco Superior Estilo Janela de Observatório / Museu Ghibli */}
								<div
									className={`arch-card-window${card.isAvatar ? " is-avatar" : ""}${
										card.isDarkContain ? " is-dark-contain" : ""
									}`}
								>
									<img src={card.previewSrc} alt={card.previewAlt} />
								</div>

								{/* Ornamento Divisório Dourado */}
								<div className="arch-ornament-divider" aria-hidden="true">
									<span className="arch-line" />
									<span className="arch-roman">{card.roman}</span>
									<span className="arch-line" />
								</div>

								<div className="arch-card-body">
									<span className="arch-card-category">{card.category}</span>
									<h3 className="arch-card-title">{data.title}</h3>
									<p className="arch-card-desc">{data.description}</p>
								</div>

								<div className="arch-card-footer">
									<span className="arch-card-cta">Explorar obra →</span>
								</div>
							</div>
						</button>
					);
				})}
			</div>
		</section>
	);
}
