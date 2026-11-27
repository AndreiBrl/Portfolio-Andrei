import { PROJECTS_CONTENT, type ProjectId } from "@/data/ghibliStation";

interface FloatingProjectsSectionProps {
	activeProjectId: ProjectId | null;
	onOpenProject: (projectId: ProjectId, originEl: HTMLElement | null) => void;
}

interface FloatingCardMeta {
	id: ProjectId;
	numeral: string;
	category: string;
	previewSrc: string;
	previewAlt: string;
	isAvatar?: boolean;
	isDarkContain?: boolean;
}

const FLOATING_CARDS: FloatingCardMeta[] = [
	{
		id: "cesama",
		numeral: "01",
		category: "Sistema Web • Python & Django",
		previewSrc: "/img/ete_cesama.png",
		previewAlt: "Sistema Cesama",
	},
	{
		id: "tribos",
		numeral: "02",
		category: "Ficção Científica • Next.js & GSAP",
		previewSrc: "/img/gorila3.png",
		previewAlt: "Tribos Ancestrais",
		isDarkContain: true,
	},
	{
		id: "sobre",
		numeral: "03",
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
				{FLOATING_CARDS.map((card, index) => {
					const data = PROJECTS_CONTENT[card.id];
					const isActive = activeProjectId === card.id;

					return (
						<button
							key={card.id}
							type="button"
							className={`ghibli-celestial-card float-stagger-${index + 1}${isActive ? " is-active" : ""}`}
							onClick={(e) => onOpenProject(card.id, e.currentTarget)}
							aria-label={`Abrir ${data.title}`}
						>
							<div
								className={`celestial-card-media${card.isAvatar ? " is-avatar" : ""}${
									card.isDarkContain ? " is-dark-contain" : ""
								}`}
							>
								<img src={card.previewSrc} alt={card.previewAlt} />
								<div className="celestial-media-sheen" aria-hidden="true" />
							</div>

							<div className="celestial-card-body">
								<div className="celestial-card-meta">
									<span className="celestial-numeral">{card.numeral}</span>
									<span className="celestial-category">{card.category}</span>
								</div>

								<h3 className="celestial-card-title">{data.title}</h3>
								<p className="celestial-card-desc">{data.description}</p>

								<span className="celestial-card-cta">
									<span>Explorar projeto</span>
									<span aria-hidden="true">→</span>
								</span>
							</div>
						</button>
					);
				})}
			</div>
		</section>
	);
}
