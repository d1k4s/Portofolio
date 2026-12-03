import React, { useState, useEffect, useRef } from 'react';
import { useI18n } from '../context/I18nContext';
import { WaveText } from './WaveText';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { GlyphBackground } from './GlyphBackground';
import { gsap } from 'gsap';

const FOCUS_ROLES_ID = [
  'Full Stack Developer & AI Engineer',
  'Cross-Platform Mobile Engineer (Flutter)',
  'Edge Computer Vision Specialist (YOLOv8)',
  'High-Performance Web & Desktop Architect',
];

const FOCUS_ROLES_EN = [
  'Full Stack Developer & AI Engineer',
  'Cross-Platform Mobile Architect (Flutter)',
  'Edge Computer Vision Specialist (YOLOv8)',
  'High-Performance Web & Desktop Engineer',
];

const HEADLINE_LINES = ['DWI NAFIS', 'MAHARDIKA'];

export const Hero: React.FC = () => {
  const { lang, t } = useI18n();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const roles = lang === 'id' ? FOCUS_ROLES_ID : FOCUS_ROLES_EN;

  // Hide the hero footer (©2026 + running role text) as soon as the user
  // scrolls, and whenever either text block starts overlapping the portrait.
  const syncHeroFooterRef = useRef<() => void>(() => {});

  useEffect(() => {
    const hero = sectionRef.current?.querySelector<HTMLElement>('.hero');
    if (!hero) return;

    const overlaps = (el: Element | null, portrait: Element) => {
      if (!el) return false;
      const a = el.getBoundingClientRect();
      const b = portrait.getBoundingClientRect();
      const gap = 16;
      return (
        a.left < b.right + gap &&
        a.right > b.left - gap &&
        a.top < b.bottom &&
        a.bottom > b.top
      );
    };

    // Once a collision happens at a given viewport width, keep the footer
    // hidden at that width. This prevents the typewriter from making the
    // footer flicker in and out as the role text grows and shrinks.
    let lockedWidth: number | null = null;

    const syncFooter = () => {
      const portrait = hero.querySelector('.hero-portrait-link');
      if (!portrait) return;

      const width = window.innerWidth;
      const collideNow =
        overlaps(hero.querySelector('.hero-focus'), portrait) ||
        overlaps(hero.querySelector('.hero-year'), portrait);

      if (collideNow) lockedWidth = width;

      const collide = collideNow || lockedWidth === width;

      hero.classList.toggle('hero-footer-hidden', window.scrollY > 24);
      hero.classList.toggle('hero-footer-collide', collide);
    };

    syncHeroFooterRef.current = syncFooter;
    syncFooter();
    window.addEventListener('scroll', syncFooter, { passive: true });
    window.addEventListener('resize', syncFooter);
    document.fonts.ready.then(syncFooter);

    return () => {
      window.removeEventListener('scroll', syncFooter);
      window.removeEventListener('resize', syncFooter);
    };
  }, []);

  useEffect(() => {
    syncHeroFooterRef.current();
  }, [displayText]);

  // Typewriter effect in hero footer
  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < current.length) {
      timer = setTimeout(() => {
        setDisplayText(current.substring(0, displayText.length + 1));
      }, 50);
    } else if (!isDeleting && displayText.length === current.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 2400);
    } else if (isDeleting && displayText.length > 0) {
      timer = setTimeout(() => {
        setDisplayText(current.substring(0, displayText.length - 1));
      }, 25);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  // Exact GSAP kinetic split typography intro timeline from aswinpanengal.me
  useEffect(() => {
    const heading = headingRef.current;
    const hero = heading?.closest<HTMLElement>('.hero');
    if (!heading || !hero) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        animate: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        if (context.conditions?.reduce) {
          hero.dataset.heroIntro = 'done';
          heading.dataset.motion = 'settled';
          return;
        }

        const letters = heading.querySelectorAll<HTMLElement>('.hero-letter');
        const tags = heading.querySelectorAll<SVGElement>('.hero-code-mark svg');
        const allItems = [...letters, ...tags];

        const tl = gsap.timeline({
          paused: true,
          onStart: () => {
            hero.dataset.heroIntro = 'pending';
            heading.dataset.motion = 'entering';
            gsap.set(allItems, { willChange: 'transform,opacity' });
          },
          onComplete: () => {
            hero.dataset.heroIntro = 'done';
            gsap.set(allItems, { clearProps: 'transform,opacity,willChange' });
            heading.dataset.motion = 'settled';
          },
        });

        tl.addLabel('tags', 0.06).addLabel('headline', 0);

        // Tags rotation and scale
        tl.fromTo(
          tags,
          {
            rotation: (i: number) => (i === 0 ? -45 : 45),
            scale: 0.96,
            opacity: 0,
            transformOrigin: '50% 50%',
          },
          {
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            stagger: 0.08,
            ease: 'power3.out',
          },
          'tags'
        );

        // Words letter stagger in opposite 3D directions
        heading.querySelectorAll<HTMLElement>('.hero-word').forEach((wordEl, wordIdx) => {
          const dir = wordIdx === 0 ? 1 : -1;
          tl.fromTo(
            wordEl.querySelectorAll<HTMLElement>('.hero-letter'),
            {
              yPercent: 105 * dir,
              rotationX: -80 * dir,
              scaleY: 0.65,
              opacity: 0,
              transformOrigin: wordIdx === 0 ? '50% 100%' : '50% 0%',
            },
            {
              yPercent: 0,
              rotationX: 0,
              scaleY: 1,
              opacity: 1,
              duration: 0.82,
              stagger: {
                each: 0.035,
                from: wordIdx === 0 ? 'start' : 'end',
              },
              ease: 'power3.out',
            },
            `headline+=${0.1 * wordIdx}`
          );
        });

        const checkInView = () => {
          const rect = heading.getBoundingClientRect();
          return Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0) >= 0.4 * rect.height;
        };

        let inView = checkInView();

        const reset = () => {
          tl.pause(0);
          hero.dataset.heroIntro = 'pending';
          heading.dataset.motion = 'ready';
          gsap.set(allItems, { opacity: 0, clearProps: 'willChange' });
        };

        const play = () => {
          reset();
          tl.restart();
        };

        const handleVisibility = () => {
          reset();
          if ((inView = checkInView())) play();
        };

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              if (entry.intersectionRatio >= 0.4 && !inView) {
                inView = true;
                play();
              }
            } else {
              reset();
              inView = false;
            }
          },
          { threshold: [0, 0.4] }
        );

        observer.observe(heading);

        if (inView) {
          play();
        } else {
          reset();
        }

        window.addEventListener('pageshow', handleVisibility);

        return () => {
          observer.disconnect();
          window.removeEventListener('pageshow', handleVisibility);
          gsap.set(allItems, { clearProps: 'transform,opacity,willChange' });
          hero.dataset.heroIntro = 'done';
          delete heading.dataset.motion;
        };
      },
      heading
    );

    return () => mm.revert();
  }, []);

  // Exact 3D Portrait Journey from aswinpanengal.me
  useEffect(() => {
    const journeyEl = journeyRef.current;
    const cardEl = cardRef.current;
    const sectionEl = sectionRef.current;
    if (!journeyEl || !cardEl || !sectionEl) return;

    const heroPortrait = sectionEl.querySelector<HTMLElement>('.hero-portrait-link');
    const bioPortrait = sectionEl.querySelector<HTMLElement>('.bio-portrait');
    const stageEl = journeyEl.querySelector<HTMLElement>('.portrait-sticky-stage');

    if (!heroPortrait || !bioPortrait || !stageEl) return;

    const noPrefMQ = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const mobileMQ = window.matchMedia('(max-width: 700px) and (pointer: coarse)');

    let animFrame = 0;
    let currentP = 0;
    let targetP = 0;
    let startY = 0;
    let travelDist = 1;
    let scaleX0 = 0.5;
    let scaleY0 = 0.5;
    let deltaY = 0;
    let deltaX = 0;
    let radius0 = 9;
    let radius1 = 16;
    let lastTime = 0;
    let isTornDown = false;

    // Render frame
    const renderCard = () => {
      const curScaleX = scaleX0 + (1 - scaleX0) * currentP;
      const curScaleY = scaleY0 + (1 - scaleY0) * currentP;
      const smoothP = currentP * currentP * (3 - 2 * currentP);

      cardEl.style.transform = `perspective(1200px) translate3d(${deltaX * (1 - currentP)}px, ${deltaY * (1 - currentP)}px, 0) scale(${curScaleX}, ${curScaleY}) rotateY(${180 * smoothP}deg)`;
      cardEl.style.borderRadius = `${radius0 + (radius1 - radius0) * currentP}px`;
      cardEl.style.willChange = currentP > 0 && currentP < 1 ? 'transform' : 'auto';

      sectionEl.classList.toggle('portrait-motion-active', targetP > 0 || currentP > 0);
    };

    // Physics spring/damping loop
    const onTick = (now: number) => {
      const dt = lastTime ? Math.min(now - lastTime, 64) : 16.67;
      lastTime = now;

      currentP += (targetP - currentP) * (1 - Math.exp(-dt / (mobileMQ.matches ? 100 : 65)));
      const isSettled = Math.abs(targetP - currentP) < 1e-4;

      if (isSettled) {
        currentP = targetP;
      }

      renderCard();

      animFrame = isSettled ? 0 : requestAnimationFrame(onTick);
      if (isSettled) {
        lastTime = 0;
      }
    };

    // Scroll listener
    const onScroll = () => {
      if (!noPrefMQ.matches) return;
      targetP = Math.max(0, Math.min(1, (window.scrollY - startY) / travelDist));
      sectionEl.classList.toggle('portrait-motion-active', targetP > 0 || currentP > 0);

      if (!animFrame && targetP !== currentP) {
        animFrame = requestAnimationFrame(onTick);
      }
    };

    // Layout computation
    const updateLayout = () => {
      if (isTornDown) return;
      if (animFrame) {
        cancelAnimationFrame(animFrame);
        animFrame = 0;
      }
      lastTime = 0;

      if (!noPrefMQ.matches) {
        sectionEl.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        return;
      }

      sectionEl.classList.add('portrait-motion-ready');

      const sRect = sectionEl.getBoundingClientRect();
      const heroRect = heroPortrait.getBoundingClientRect();
      const bioRect = bioPortrait.getBoundingClientRect();
      const viewportH = mobileMQ.matches
        ? stageEl.getBoundingClientRect().height
        : document.documentElement.clientHeight;

      const stickyTop = viewportH - 20 - bioRect.height;
      startY = sRect.top + window.scrollY;
      travelDist = bioRect.top + window.scrollY - startY - stickyTop;

      if (travelDist <= 0 || !bioRect.width) {
        sectionEl.classList.remove('portrait-motion-ready', 'portrait-motion-active');
        return;
      }

      scaleX0 = heroRect.width / bioRect.width;
      scaleY0 = heroRect.height / bioRect.height;
      deltaY = heroRect.top + window.scrollY - startY - stickyTop - (bioRect.height - heroRect.height) / 2;
      deltaX = heroRect.left + heroRect.width / 2 - (bioRect.left + bioRect.width / 2);

      const heroComputed = getComputedStyle(heroPortrait);
      const bioComputed = getComputedStyle(bioPortrait);

      radius0 = parseFloat(heroComputed.borderTopLeftRadius || '9') / Math.min(scaleX0, scaleY0);
      radius1 = parseFloat(bioComputed.borderTopLeftRadius || '16');

      journeyEl.style.height = `${travelDist + viewportH}px`;
      cardEl.style.width = `${bioRect.width}px`;
      cardEl.style.height = `${bioRect.height}px`;
      cardEl.style.left = `${bioRect.left - sRect.left}px`;
      cardEl.style.top = `${stickyTop}px`;

      currentP = targetP = Math.max(0, Math.min(1, (window.scrollY - startY) / travelDist));
      sectionEl.classList.toggle('portrait-motion-active', targetP > 0);
      renderCard();
      sectionEl.classList.add('portrait-motion-ready');
    };

    const ro = new ResizeObserver(updateLayout);
    ro.observe(heroPortrait);
    ro.observe(bioPortrait);

    let lastW = window.innerWidth;
    const onResize = () => {
      if (mobileMQ.matches && window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      updateLayout();
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pageshow', updateLayout);
    noPrefMQ.addEventListener('change', updateLayout);

    updateLayout();
    document.fonts.ready.then(updateLayout);

    return () => {
      isTornDown = true;
      if (animFrame) cancelAnimationFrame(animFrame);
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pageshow', updateLayout);
      noPrefMQ.removeEventListener('change', updateLayout);
      sectionEl.classList.remove('portrait-motion-ready', 'portrait-motion-active');
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      {/* 3D Portrait Journey Sticky Stage */}
      <div ref={journeyRef} className="portrait-journey" aria-hidden="true">
        <div className="portrait-sticky-stage">
          <div ref={cardRef} className="portrait-card">
            <div className="portrait-face portrait-face-front">
              <img
                src="/bg.jpg"
                alt=""
                width={1280}
                height={1280}
                loading="eager"
              />
            </div>
            <div className="portrait-face portrait-face-back">
              <img
                src="/bg.jpg"
                alt=""
                width={1280}
                height={1280}
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Fullscreen Section */}
      <div className="hero wrap" data-hero-intro="pending">
        <GlyphBackground />

        {/* Hero Portrait Anchor Link */}
        <a href="#biography" className="hero-portrait-link" aria-label="About Dwi Nafis Mahardika">
          <img
            src="/bg.jpg"
            alt="Dwi Nafis Mahardika in black and white"
            width={1280}
            height={1280}
            loading="eager"
          />
        </a>

        {/* Kinetic Typography Headline */}
        <div className="hero-heading-composition">
          <h1
            ref={headingRef}
            className="hero-title hero-display-title"
            aria-label="Dwi Nafis Mahardika"
          >
            {HEADLINE_LINES.map((line, lineIdx) => (
              <span key={line} className="title-line" aria-hidden="true">
                <span className="hero-word">
                  {lineIdx === 0 ? (
                    <span className="hero-code-open hero-code-mark" aria-hidden="true">
                      <svg
                        viewBox="20 0 110 160"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="16"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        focusable="false"
                      >
                        <path
                          className="hero-code-depth"
                          opacity=".16"
                          d="M105 30 48 80 105 130"
                          transform="translate(5 6)"
                        />
                        <path d="M105 30 48 80 105 130" />
                      </svg>
                    </span>
                  ) : (
                    <span className="hero-code-close hero-code-mark" aria-hidden="true">
                      <svg
                        viewBox="0 0 180 160"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="16"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        focusable="false"
                      >
                        <path
                          className="hero-code-depth"
                          opacity=".16"
                          d="M65 30 25 130M100 30 157 80 100 130"
                          transform="translate(5 6)"
                        />
                        <path d="M65 30 25 130M100 30 157 80 100 130" />
                      </svg>
                    </span>
                  )}

                  {Array.from(line).map((char, charIdx) => (
                    <span key={charIdx} className="hero-letter-window">
                      <span className="hero-letter">
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </h1>
        </div>

        {/* Hero Footer Meta */}
        <div className="hero-footer">
          <span className="hero-year">©2026</span>
          <span className="hero-focus">
            <span className="terminal-text">
              <span>{displayText || 'FULL STACK DEVELOPER & AI ENGINEER'}</span>
              <span className="terminal-caret" aria-hidden="true" />
            </span>
          </span>
        </div>
      </div>

      {/* Biography 3-Column Section */}
      <div id="biography" className="biography wrap measure-content">
        {/* Column 1: Intro & Position */}
        <div className="bio-introduction">
          <h2>
            {t.hero.greeting} <br />
            <span>Dwi Nafis.</span>
          </h2>
          <p className="bio-role">
            <span>{t.hero.tagline}</span>
          </p>

          <div className="bio-current">
            <span>{t.hero.currentPrefix}</span>
            <p>
              <strong>{t.hero.currentCompany}</strong> <br />
              <span>{t.hero.currentRole}</span> <br />
              <span className="text-sm flex items-center gap-1.5 mt-1 text-[var(--sc-ink-soft)]">
                <MapPin size={13} /> {t.hero.currentLocation}
              </span>
            </p>
          </div>
        </div>

        {/* Column 2: Bio Portrait Landing Slot */}
        <figure className="bio-portrait">
          <img
            src="/bg.jpg"
            alt="Portrait of Dwi Nafis Mahardika"
            loading="lazy"
            width={1280}
            height={1280}
          />
        </figure>

        {/* Column 3: Lead & CTAs */}
        <div className="bio-description">
          <p className="bio-lead">
            {t.hero.bio}
          </p>

          <div className="bio-actions">
            <a href="#projects" className="bio-projects wave-target">
              <WaveText>{t.hero.ctaProjects}</WaveText>
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="wave-target">
              <WaveText>{lang === 'id' ? 'Hubungi saya' : "Let's talk."}</WaveText>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
