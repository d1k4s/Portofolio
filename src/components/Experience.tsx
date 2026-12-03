import React, { useRef, useState, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Experience: React.FC = () => {
  const { t } = useI18n();
  const roadmapRef = useRef<HTMLDivElement>(null);
  const inkPathRef = useRef<SVGPathElement>(null);
  const [road, setRoad] = useState({ d: '', width: 1, height: 1 });
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Compute a subtle undulating SVG path through every stop marker.
  useEffect(() => {
    const container = roadmapRef.current;
    if (!container) return;

    let unmounted = false;

    const calcPath = () => {
      if (unmounted) return;
      const rect = container.getBoundingClientRect();
      const markers = Array.from(container.querySelectorAll<HTMLElement>('.journey-stop-marker')).map(m => {
        const mRect = m.getBoundingClientRect();
        return {
          x: mRect.left - rect.left + mRect.width / 2,
          y: mRect.top - rect.top + mRect.height / 2,
        };
      });

      if (markers.length < 2) return;

      // Single left-spine timeline at every breakpoint. The small alternating
      // control-point offset keeps the connecting line alive without letting
      // it drift into the compact ledger text.
      let d = `M ${markers[0].x} ${markers[0].y}`;

      for (let i = 1; i < markers.length; i++) {
        const prev = markers[i - 1];
        const curr = markers[i];
        const midY = (prev.y + curr.y) / 2;
        const amplitude = (i % 2 === 0 ? 1 : -1) * 8;
        d += ` C ${prev.x + amplitude} ${midY}, ${curr.x - amplitude} ${midY}, ${curr.x} ${curr.y}`;
      }

      setRoad({ d, width: rect.width, height: rect.height });
    };

    const ro = new ResizeObserver(calcPath);
    ro.observe(container);
    container.querySelectorAll('.journey-stop').forEach(s => ro.observe(s));

    window.addEventListener('resize', calcPath, { passive: true });
    calcPath();
    document.fonts.ready.then(calcPath);

    return () => {
      unmounted = true;
      ro.disconnect();
      window.removeEventListener('resize', calcPath);
    };
  }, [t]);

  // GSAP ScrollTrigger path draw. Respect reduced motion by showing the
  // finished line immediately instead of animating it.
  useEffect(() => {
    const ink = inkPathRef.current;
    const container = roadmapRef.current;
    if (!ink || !container || !road.d) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(ink, { strokeDasharray: 1, strokeDashoffset: 0 });
      return;
    }

    gsap.set(ink, { strokeDasharray: 1, strokeDashoffset: 1 });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top 78%',
      end: 'bottom 88%',
      scrub: 1,
      onUpdate: (self) => {
        gsap.to(ink, {
          strokeDashoffset: 1 - self.progress,
          duration: 0.1,
          ease: 'none',
          overwrite: 'auto',
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [road.d]);

  return (
    <section id="experience" className="experience-section section-pad border-b border-[var(--sc-border)]">
      <div className="wrap">
        {/* Section Heading */}
        <div className="journey-heading">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--sc-ink)]">
            {t.experience.sectionTitle}
          </h2>
          <p className="text-base sm:text-lg text-[var(--sc-ink-soft)] mt-2">
            {t.experience.sectionSubtitle}
          </p>
        </div>

        {/* Compact Ledger Timeline */}
        <div ref={roadmapRef} className="journey-roadmap">
          {/* Dynamic SVG Road */}
          {road.d && (
            <svg
              className="journey-road"
              viewBox={`0 0 ${road.width} ${road.height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="journey-road-base" d={road.d} />
              <path
                ref={inkPathRef}
                className="journey-road-ink"
                d={road.d}
                pathLength="1"
              />
            </svg>
          )}

          {/* Stops */}
          {t.experience.items.map((item) => {
            const isExpanded = !!expandedMap[item.id];
            return (
              <article
                key={item.id}
                className={`journey-stop ${item.isCurrent ? 'journey-now' : ''} ${isExpanded ? 'is-open' : ''}`}
              >
                <span className="journey-stop-marker" aria-hidden="true">
                  <span />
                </span>

                <button
                  type="button"
                  className="journey-stop-content"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={isExpanded}
                >
                  <span className="journey-meta">
                    <span className="journey-period">
                      <span className="journey-period-full">{item.period}</span>
                      <span className="journey-period-short">{item.periodShort ?? item.period}</span>
                      {item.isCurrent && (
                        <span className="journey-current">
                          {t.experience.currentRoleBadge}
                        </span>
                      )}
                    </span>
                    <span className="journey-company">{item.company}</span>
                  </span>

                  <span className="journey-role">{item.role}</span>

                  <span className="journey-extra">
                    <span className="journey-location">{item.location}</span>
                    <span className="journey-desc">{item.description}</span>
                  </span>

                  <span className="journey-chevron" aria-hidden="true">
                    <Plus size={14} />
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
