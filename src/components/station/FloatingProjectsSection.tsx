"use client";

import { useState } from "react";
import { PROJECTS_CONTENT, type ProjectId } from "@/data/ghibliStation";

interface FloatingCardMeta {
	id: ProjectId;
	numeral: string;
	category: string;
	previewSrc: string;
	previewAlt: string;
	isAvatar?: boolean;
	isDarkContain?: boolean;
	moreHref: string;
	moreLabel: string;
}

const FLOATING_CARDS: FloatingCardMeta[] = [
	{
		id: "cesama",
		numeral: "01",
		category: "Sistema Web",
		previewSrc: "/img/ete_cesama.png",
		previewAlt: "Sistema Cesama",
		moreHref: "https://github.com/AndreiBrl",
		moreLabel: "Ver mais no GitHub →",
	},
	{
		id: "tribos",
		numeral: "02",
		category: "Ficção Científica",
		previewSrc: "/img/gorila3.png",
		previewAlt: "Tribos Ancestrais",
		isDarkContain: true,
		moreHref: "https://www.tribosancestrais.com.br",
		moreLabel: "Ver mais →",
	},
	{
		id: "sobre",
		numeral: "03",
		category: "Sobre o Autor",
		previewSrc: "/img/perfil.png",
		previewAlt: "Andrei Barbuto",
		isAvatar: true,
		moreHref: "https://github.com/AndreiBrl",
		moreLabel: "Ver mais no GitHub →",
	},
];

export function FloatingProjectsSection() {
	const [flippedMap, setFlippedMap] = useState<Record<ProjectId, boolean>>({
		cesama: false,
		tribos: false,
		sobre: false,
	});

	const toggleCard = (id: ProjectId) => {
		setFlippedMap((prev) => ({
			...prev,
			[id]: !prev[id],
		}));
	};

	return (
		<section className="universe-projects-section" id="projetos" aria-label="Projetos">
			<div className="floating-islands-grid">
				{FLOATING_CARDS.map((card) => {
					const data = PROJECTS_CONTENT[card.id];
					const isFlipped = flippedMap[card.id];

					return (
						<div
							key={card.id}
							className={`ghibli-arch-flip-scene${isFlipped ? " is-flipped" : ""}`}
							onClick={() => toggleCard(card.id)}
							onKeyDown={(e) => {
								if (e.key === "Enter" || e.key === " ") {
									e.preventDefault();
									toggleCard(card.id);
								}
							}}
							role="button"
							tabIndex={0}
							aria-pressed={isFlipped}
							aria-label={
								isFlipped
									? `${data.title} — clique para voltar`
									: `${data.title} — clique para girar e ver detalhes`
							}
						>
							<div className="ghibli-arch-flipper">
								{/* FRENTE DA CARTA (Arco de Observatório no Design do Projeto) */}
								<div className="arch-face arch-face-front">
									<div className="arch-inner-border">
										<div
											className={`arch-window-media${card.isAvatar ? " is-avatar" : ""}${
												card.isDarkContain ? " is-dark-contain" : ""
											}`}
										>
											<img src={card.previewSrc} alt={card.previewAlt} />
										</div>

										<div className="arch-sky-divider" aria-hidden="true">
											<span className="arch-sky-line" />
											<span className="arch-numeral-pill">{card.numeral}</span>
											<span className="arch-sky-line" />
										</div>

										<div className="arch-front-body">
											<span className="arch-category-label">{card.category}</span>
											<h3 className="arch-front-title">{data.title}</h3>
											<p className="arch-front-desc">{data.description}</p>
										</div>

										<div className="arch-front-footer">
											<span className="arch-flip-hint">↻ Clique para girar</span>
										</div>
									</div>
								</div>

								{/* VERSO DA CARTA (Sem repetir imagem/título/descrição da frente) */}
								<div className="arch-face arch-face-back">
									<div className="arch-inner-border arch-back-border">
										<div className="arch-back-header">
											<span className="arch-back-pill">{card.numeral} // DETALHES</span>
										</div>

										{data.mediaType === "youtube" && (
											<div
												className="arch-back-video"
												onClick={(e) => e.stopPropagation()}
												onKeyDown={(e) => e.stopPropagation()}
											>
												<iframe
													src={data.mediaSrc}
													title={data.mediaAlt}
													allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
													allowFullScreen
												/>
											</div>
										)}

										<div className="arch-back-features">
											<span className="arch-back-section-title">✦ {data.featuresTitle}</span>
											<ul className="arch-back-list">
												{data.features.map((f) => (
													<li key={f.label}>
														<strong>{f.label}:</strong> {f.text}
													</li>
												))}
											</ul>
										</div>

										<div className="arch-back-tags">
											{data.tags.map((tag) => (
												<span key={tag}>{tag}</span>
											))}
										</div>

										<div className="arch-back-actions">
											<a
												href={card.moreHref}
												target="_blank"
												rel="noreferrer"
												className="arch-btn-more"
												onClick={(e) => e.stopPropagation()}
											>
												{card.moreLabel}
											</a>

											<button
												type="button"
												className="arch-btn-back"
												onClick={(e) => {
													e.stopPropagation();
													toggleCard(card.id);
												}}
											>
												↺ Voltar
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
}
