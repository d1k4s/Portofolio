import React, { useState, useRef, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { WaveText } from './WaveText';
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  ExternalLink,
  Clock,
  Smartphone,
  Server,
  Layers,
  X,
} from 'lucide-react';

export const Projects: React.FC = () => {
  const { lang, t } = useI18n();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [archRoute, setArchRoute] = useState<'client' | 'worker'>('client');
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeProject = activeId
    ? t.projects.items.find((p) => p.id === activeId)
    : undefined;

  // Scroll the freshly opened case study into view. The panel only mounts
  // after activeId is set, so this runs once its ref is attached.
  useEffect(() => {
    if (!activeId) return;

    const panel = panelRef.current;
    if (!panel) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Measure from layout offsets (not getBoundingClientRect) because the
    // panel plays a translateY entrance animation; measuring its live rect
    // would make the scroll land ~14px off once the animation settles.
    let top = 0;
    let node: HTMLElement | null = panel;
    while (node) {
      top += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }

    const scrollPadding =
      parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop
      ) || 0;

    window.scrollTo({
      top: Math.max(0, top - scrollPadding),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [activeId]);

  const handleSelectProject = (id: string, el: HTMLElement) => {
    setActiveId(id);
    setArchRoute('client');

    // Center the chosen card inside the horizontal track. The vertical
    // scroll to the opened case study is handled by the effect above.
    const track = trackRef.current;
    if (!track) return;

    const trackRect = track.getBoundingClientRect();
    const cardRect = el.getBoundingClientRect();
    const delta =
      cardRect.left -
      trackRect.left -
      (track.clientWidth - cardRect.width) / 2;

    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: 'smooth',
    });
  };

  const scrollByCards = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.85,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="projects-section section-pad border-b border-[var(--line)]">
      <div className="wrap">
        {/* Section Heading */}
        <div className="section-heading flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--sc-ink)]">
              {t.projects.sectionTitle}
            </h2>
            <p className="projects-intro">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          {import.meta.env.VITE_GITHUB_URL && (
            <a
              href={import.meta.env.VITE_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="wave-target inline-flex items-center gap-2 text-sm font-semibold text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] transition-colors self-start md:self-auto py-2"
            >
              <GitBranch size={16} />
              <WaveText>{t.projects.githubLabel}</WaveText>
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        {/* Horizontal Project Folders Carousel */}
        <div className="project-carousel">
          <div
            ref={trackRef}
            className="project-carousel-track"
            role="region"
            aria-label={lang === 'id' ? 'Daftar karya terpilih' : 'Selected works list'}
            tabIndex={0}
          >
            {t.projects.items.map((proj) => {
              const isSelected = activeId === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  className={`project-folder wave-target${isSelected ? ' is-selected' : ''}`}
                  aria-expanded={isSelected}
                  aria-controls="project-case-study"
                  onClick={(event) => handleSelectProject(proj.id, event.currentTarget)}
                >
                  <div className="folder-scene">
                    <div className="folder-back" />

                    {/* Paper 1: angled back */}
                    <div className="folder-paper folder-paper-back">
                      <span className="text-[10px] uppercase tracking-wider text-[var(--sc-ink-soft)]">
                        {proj.category}
                      </span>
                      <p className="line-clamp-2 text-xs font-semibold text-[var(--sc-ink)]">
                        {proj.title}
                      </p>
                    </div>

                    {/* Paper 2: image preview */}
                    <div className="folder-paper folder-paper-preview">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                      />
                    </div>

                    {/* Paper 3: front lines */}
                    <div className="folder-paper folder-paper-front">
                      <div className="folder-paper-lines" />
                    </div>

                    {/* Front translucent flap */}
                    <div className="folder-front">
                      <span className="folder-front-title">{proj.title}</span>
                      <span className="folder-open-icon">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>

                  <div className="folder-caption">
                    <span>{proj.category}</span>
                    <span className="folder-caption-action">
                      {lang === 'id' ? 'Buka studi kasus' : 'Explore case study'} &rarr;
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="project-carousel-controls">
            <button type="button" onClick={() => scrollByCards(-1)} aria-label={lang === 'id' ? 'Karya sebelumnya' : 'Previous project'}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={() => scrollByCards(1)} aria-label={lang === 'id' ? 'Karya berikutnya' : 'Next project'}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {!activeProject && (
          <p className="project-select-hint">
            {lang === 'id'
              ? 'Pilih salah satu karya di atas untuk membuka studi kasusnya.'
              : 'Select a project above to open its case study.'}
          </p>
        )}

        {/* Selected Project Case Study / Details Panel */}
        {activeProject && (
          <div
            ref={panelRef}
            id="project-case-study"
            key={activeProject.id}
            className="project-details-panel"
          >
            <div className="project-panel-head">
              <span className="project-panel-meta">
                {lang === 'id' ? 'Studi Kasus Proyek Terbuka' : 'Open Project Case Study'}
              </span>
              <div className="project-panel-head-right">
                <span className="project-panel-title">{activeProject.title}</span>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="project-panel-close"
                  aria-label={lang === 'id' ? 'Tutup studi kasus' : 'Close case study'}
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            <article className="project-study">
              {/* Left Column: Sticky Image */}
              <div className="project-image-link">
                <figure className="project-image">
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} screenshot`}
                    loading="lazy"
                  />
                </figure>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {activeProject.links.github && (
                    activeProject.pending?.source ? (
                      <button
                        type="button"
                        disabled
                        title={lang === 'id' ? 'Repo belum dipublikasikan' : 'Repository not published yet'}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-[var(--line)] bg-[var(--sc-surface)] text-[var(--sc-ink-soft)] text-xs font-semibold opacity-60 cursor-not-allowed select-none"
                      >
                        <GitBranch size={14} />
                        <span>{t.projects.sourcePendingLabel}</span>
                        <Clock size={14} />
                      </button>
                    ) : (
                      <a
                        href={activeProject.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wave-target inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--sc-surface)] hover:bg-[var(--sc-ink)] hover:text-[var(--sc-canvas)] text-xs font-semibold transition-colors"
                      >
                        <GitBranch size={14} />
                        <WaveText>{t.projects.sourceLabel}</WaveText>
                        <ArrowUpRight size={14} />
                      </a>
                    )
                  )}
                  {activeProject.links.demo && (
                    activeProject.pending?.demo ? (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-[var(--line)] bg-[var(--sc-surface)] text-[var(--sc-ink-soft)] text-xs font-semibold opacity-60 cursor-not-allowed select-none"
                      >
                        <ExternalLink size={14} />
                        <span>{t.projects.demoInProgressLabel}</span>
                        <Clock size={14} />
                      </button>
                    ) : (
                      <a
                        href={activeProject.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wave-target inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--sc-ink)] text-[var(--sc-canvas)] hover:opacity-90 text-xs font-semibold transition-opacity"
                      >
                        <ExternalLink size={14} />
                        <WaveText>{t.projects.demoLabel}</WaveText>
                        <ArrowUpRight size={14} />
                      </a>
                    )
                  )}
                </div>
              </div>

              {/* Right Column: Case Study Facts & Narrative */}
              <div className="study-content">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--sc-ink-soft)] mb-2">
                  {activeProject.category}
                </p>
                <h3 className="text-3xl sm:text-4xl font-bold text-[var(--sc-ink)] tracking-tight">
                  {activeProject.title}
                </h3>
                <p className="text-lg text-[var(--sc-ink-soft)] mt-3 leading-relaxed">
                  {activeProject.tagline}
                </p>

                {/* Facts Table */}
                <dl className="case-study-facts">
                  <div>
                    <dt>{lang === 'id' ? 'Peran' : 'Role'}</dt>
                    <dd>{activeProject.role}</dd>
                  </div>
                  <div>
                    <dt>{lang === 'id' ? 'Cakupan' : 'Ownership'}</dt>
                    <dd>{lang === 'id' ? 'Analisis Kebutuhan, UI/UX Design, Development, Integrasi, Testing' : 'End to End Architecture & Delivery'}</dd>
                  </div>
                  <div>
                    <dt>{lang === 'id' ? 'Teknologi' : 'Stack'}</dt>
                    <dd>{activeProject.stack.join(' · ')}</dd>
                  </div>
                </dl>

                {/* Impact Metric Comparison Box */}
                <div className="case-study-impact">
                  <div>
                    <dt>{lang === 'id' ? 'Sebelumnya / Manual' : 'Before · Baseline'}</dt>
                    <dd className="text-[var(--sc-ink-soft)]">
                      {activeProject.before ?? 'Manual'}
                    </dd>
                  </div>
                  <ArrowRight size={24} className="text-[var(--sc-ink-soft)] flex-shrink-0" />
                  <div>
                    <dt>{lang === 'id' ? 'Hasil / Otomasi' : 'After · Deployed'}</dt>
                    <dd className="text-emerald-600 dark:text-emerald-400">
                      {activeProject.outcome}
                    </dd>
                  </div>
                </div>

                {/* Interactive Architecture Routing Exhibit */}
                <div className="architecture-exhibit">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--sc-ink-soft)]">
                      {lang === 'id' ? 'Simulasi Alur Arsitektur' : 'Architecture Route Simulation'}
                    </span>
                    <span className="text-[11px] text-[var(--sc-ink-soft)]">
                      {archRoute === 'client'
                        ? (lang === 'id' ? 'Aliran Klien / Edge' : 'Client / Edge Stream')
                        : (lang === 'id' ? 'Database & Webhook' : 'Database & Webhook')}
                    </span>
                  </div>

                  <div className="route-switch">
                    <button
                      type="button"
                      aria-pressed={archRoute === 'client'}
                      onClick={() => setArchRoute('client')}
                    >
                      <Smartphone size={14} />
                      <span>{lang === 'id' ? 'Frontend' : 'Frontend'}</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={archRoute === 'worker'}
                      onClick={() => setArchRoute('worker')}
                    >
                      <Server size={14} />
                      <span>{lang === 'id' ? 'Backend' : 'Backend'}</span>
                    </button>
                  </div>

                  <div className="routing-diagram">
                    <div className="diagram-input">
                      <span>
                        {archRoute === 'client'
                          ? (lang === 'id' ? 'Input: Sentuhan Pengguna / Stream Kamera' : 'Input: User Touch / Camera Stream')
                          : (lang === 'id' ? 'Input: Webhook / Listener DB' : 'Input: Webhook / DB Listener')}
                      </span>
                    </div>
                    <div className="diagram-stem" />
                    <div className="router-node">
                      <strong>
                        {archRoute === 'client'
                          ? (lang === 'id' ? 'State Lokal / Inferensi Model / State Cloud' : 'Local State / Model Inference / Cloud State')
                          : (lang === 'id' ? 'Dispatcher Waktu Nyata' : 'Real Time Dispatcher')}
                      </strong>
                    </div>

                    <div className="engine-columns">
                      <div className={`engine-node ${archRoute === 'client' ? 'engine-active' : ''}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <Layers size={14} />
                          <span>Client Engine</span>
                        </div>
                        <span className="text-[11px] text-[var(--sc-ink-soft)]">
                          Mobile / Desktop / Website 
                        </span>
                      </div>

                      <div className={`engine-node ${archRoute === 'worker' ? 'engine-active' : ''}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <Server size={14} />
                          <span>Sync Engine</span>
                        </div>
                        <span className="text-[11px] text-[var(--sc-ink-soft)]">
                          Cloud / SQLite / Webhook 
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative Details */}
                <div className="space-y-4 pt-2 text-[var(--sc-ink)] leading-relaxed text-sm sm:text-base">
                  <p>{activeProject.description}</p>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};
