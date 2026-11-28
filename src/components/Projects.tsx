import React, { useState, useRef } from 'react';
import { useI18n } from '../context/I18nContext';
import { WaveText } from './WaveText';
import { ArrowUpRight, ArrowRight, GitBranch, ExternalLink, Smartphone, Server, Layers } from 'lucide-react';

export const Projects: React.FC = () => {
  const { lang, t } = useI18n();
  const [activeId, setActiveId] = useState<string>('asli-wangi-pos');
  const [archRoute, setArchRoute] = useState<'client' | 'worker'>('client');
  const detailsRef = useRef<HTMLDivElement>(null);

  const activeProject = t.projects.items.find((p) => p.id === activeId) || t.projects.items[0];

  const handleSelectProject = (id: string) => {
    setActiveId(id);
    setArchRoute('client');
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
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

          <a
            href="https://github.com/REDACTED"
            target="_blank"
            rel="noopener noreferrer"
            className="wave-target inline-flex items-center gap-2 text-sm font-semibold text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] transition-colors self-start md:self-auto py-2"
          >
            <GitBranch size={16} />
            <WaveText>{t.projects.githubLabel}</WaveText>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* 3D Folders Grid */}
        <div className="project-folder-grid">
          {t.projects.items.map((proj) => {
            const isSelected = activeId === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                className="project-folder wave-target"
                aria-expanded={isSelected}
                onClick={() => handleSelectProject(proj.id)}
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

        {/* Selected Project Case Study / Details Panel */}
        {activeProject && (
          <div ref={detailsRef} className="project-details-panel">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-[var(--line)]">
              <span className="text-xs uppercase font-bold tracking-wider text-[var(--sc-ink-soft)]">
                {lang === 'id' ? 'Studi Kasus Proyek Terbuka' : 'Open Project Case Study'}
              </span>
              <button
                onClick={() => detailsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="text-xs font-semibold text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] flex items-center gap-1"
              >
                <span>{activeProject.title}</span>
              </button>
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
                    <a
                      href={activeProject.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wave-target inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--sc-surface)] hover:bg-[var(--sc-ink)] hover:text-[var(--sc-canvas)] text-xs font-semibold transition-colors"
                    >
                      <GitBranch size={14} />
                      <WaveText>{lang === 'id' ? 'Kode Sumber' : 'View Source'}</WaveText>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {activeProject.links.demo && (
                    <a
                      href={activeProject.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wave-target inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--sc-ink)] text-[var(--sc-canvas)] hover:opacity-90 text-xs font-semibold transition-opacity"
                    >
                      <ExternalLink size={14} />
                      <WaveText>{lang === 'id' ? 'Kunjungi Demo' : 'Live Demo'}</WaveText>
                      <ArrowUpRight size={14} />
                    </a>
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
                    <dd>{lang === 'id' ? 'Lead Engineer & Developer' : 'Lead Engineer & Developer'}</dd>
                  </div>
                  <div>
                    <dt>{lang === 'id' ? 'Cakupan' : 'Ownership'}</dt>
                    <dd>{lang === 'id' ? 'Analisis, Arsitektur, Implementasi & UAT' : 'End-to-End Architecture & Delivery'}</dd>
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
                      {activeProject.id === 'asli-wangi-pos'
                        ? '~2-3% Fee'
                        : activeProject.id === 'sari-wangi-sync'
                        ? 'Manual Stock'
                        : activeProject.id === 'sultan-farm-vision'
                        ? 'Manual Count'
                        : 'Manual Steps'}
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
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--sc-ink-soft)]">
                      {lang === 'id' ? 'Simulasi Alur Arsitektur' : 'Architecture Route Simulation'}
                    </span>
                    <span className="text-[11px] text-[var(--sc-ink-soft)]">
                      {archRoute === 'client' ? 'Client / Edge Stream' : 'Backend & Webhook Stream'}
                    </span>
                  </div>

                  <div className="route-switch">
                    <button
                      type="button"
                      aria-pressed={archRoute === 'client'}
                      onClick={() => setArchRoute('client')}
                    >
                      <Smartphone size={14} />
                      <span>{lang === 'id' ? 'Frontend / Edge Layer' : 'Frontend / Edge Layer'}</span>
                    </button>
                    <button
                      type="button"
                      aria-pressed={archRoute === 'worker'}
                      onClick={() => setArchRoute('worker')}
                    >
                      <Server size={14} />
                      <span>{lang === 'id' ? 'Cloud & Webhook Sync' : 'Cloud & Webhook Sync'}</span>
                    </button>
                  </div>

                  <div className="routing-diagram">
                    <div className="diagram-input">
                      <span>
                        {archRoute === 'client'
                          ? 'Input: User Touch / Camera Stream'
                          : 'Input: Bank QRIS Webhook / DB Listener'}
                      </span>
                    </div>
                    <div className="diagram-stem" />
                    <div className="router-node">
                      <strong>
                        {archRoute === 'client' ? 'Local State / Model Inference' : 'Async Real-Time Dispatcher'}
                      </strong>
                    </div>

                    <div className="engine-columns">
                      <div className={`engine-node ${archRoute === 'client' ? 'engine-active' : ''}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <Layers size={14} />
                          <span>Client Engine</span>
                        </div>
                        <span className="text-[11px] text-[var(--sc-ink-soft)]">
                          Flutter UI / Electron / YOLO Edge
                        </span>
                      </div>

                      <div className={`engine-node ${archRoute === 'worker' ? 'engine-active' : ''}`}>
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <Server size={14} />
                          <span>Sync Engine</span>
                        </div>
                        <span className="text-[11px] text-[var(--sc-ink-soft)]">
                          Firebase / Supabase / Python API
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
