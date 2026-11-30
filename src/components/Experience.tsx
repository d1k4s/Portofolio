import React, { useRef, useState, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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

  // Compute curved SVG path dynamically connecting all stop markers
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

      const isMobile = window.matchMedia('(max-width: 899px)').matches;
      let d = `M ${markers[0].x} ${markers[0].y}`;

      for (let i = 1; i < markers.length; i++) {
        const prev = markers[i - 1];
        const curr = markers[i];
        if (isMobile) {
          const midY = (prev.y + curr.y) / 2;
          d += ` C ${prev.x + 24} ${midY}, ${curr.x - 16} ${midY}, ${curr.x} ${curr.y}`;
        } else {
          const midX = (prev.x + curr.x) / 2;
          d += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`;
        }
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

  // GSAP ScrollTrigger path draw
  useEffect(() => {
    const ink = inkPathRef.current;
    const container = roadmapRef.current;
    if (!ink || !container || !road.d) return;

    gsap.set(ink, { strokeDasharray: 1, strokeDashoffset: 1 });

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top 75%',
      end: 'bottom 85%',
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

  const itemsCount = t.experience.items.length;

  return (
    <section id="experience" className="section-pad border-b border-[var(--sc-border)]">
      <div className="wrap">
        {/* Section Heading */}
        <div className="mb-10 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--sc-ink)]">
            {t.experience.sectionTitle}
          </h2>
          <p className="text-base sm:text-lg text-[var(--sc-ink-soft)] mt-2">
            {t.experience.sectionSubtitle}
          </p>
        </div>

        {/* Roadmap Container with Dynamic Items Count */}
        <div
          ref={roadmapRef}
          className="journey-roadmap"
          style={{ '--items-count': itemsCount } as React.CSSProperties}
        >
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
                className={`journey-stop ${item.isCurrent ? 'journey-now' : ''}`}
              >
                <span className="journey-stop-marker" aria-hidden="true">
                  <span />
                </span>

                <div className="journey-stop-content">
                  <p className="journey-date">
                    <span>{item.period}</span>
                    {item.isCurrent && (
                      <span className="journey-current">
                        {t.experience.currentRoleBadge}
                      </span>
                    )}
                  </p>

                  <h3 className="text-xl font-bold text-[var(--sc-ink)] tracking-tight">
                    {item.role}
                  </h3>
                  <p className="text-sm font-semibold text-[var(--sc-ink-soft)] mt-1">
                    {item.company} &middot; {item.location}
                  </p>
                  
                  <div className="mt-3">
                    <p
                      className={`text-sm text-[var(--sc-ink-soft)] leading-relaxed transition-all ${
                        isExpanded ? '' : 'line-clamp-2'
                      }`}
                    >
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="mt-2 text-xs font-mono text-[var(--sc-ink)] hover:text-[var(--sc-ink-soft)] inline-flex items-center gap-1 border border-[var(--line)] hover:border-[var(--sc-ink)] rounded px-2.5 py-1 transition-colors"
                      aria-expanded={isExpanded}
                    >
                      <span>
                        {isExpanded ? t.experience.collapseDetail : t.experience.expandDetail}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
