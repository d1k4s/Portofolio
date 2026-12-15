import React, { useRef, useState, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { WaveText } from './WaveText';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { crowdScales } from '../data/crowdData';

const SPRITE_URLS = Array.from(
  { length: 7 },
  (_, idx) => `/footer/bengaluru/crowd-${String(idx + 1).padStart(2, '0')}.webp`
);

interface Pedestrian {
  cell: number;
  layer: number;
  h: number;
  w: number;
  baseline: number;
  speed: number;
  phase: number;
  direction: number;
}

export const FooterCrowd: React.FC = () => {
  const { lang, t } = useI18n();
  const sceneRef = useRef<HTMLButtonElement>(null);
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);

  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);

  // Sync state refs for requestAnimationFrame
  const syncRef = useRef({
    paused: false,
    reduced: false,
    sync: () => {},
  });

  useEffect(() => {
    syncRef.current.paused = paused;
    syncRef.current.reduced = reducedMotion;
    syncRef.current.sync();
  }, [paused, reducedMotion]);

  // Reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener('change', updateMotion);
    return () => mq.removeEventListener('change', updateMotion);
  }, []);

  // Main Canvas render loop & intersection observer
  useEffect(() => {
    const scene = sceneRef.current;
    const canvases = [backCanvasRef.current, frontCanvasRef.current];
    const ctxs = canvases.map((c) => c?.getContext('2d'));

    if (!scene || !canvases[0] || !canvases[1] || !ctxs[0] || !ctxs[1]) return;

    let unmounted = false;
    let isIntersecting = false;
    let loaded = false;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let time = 0;
    let lastTime = 0;
    let animId = 0;
    let maxW = 0;
    let trackSpan = 0;
    let pedestrians: Pedestrian[] = [];

    // Load sprite sheets
    const images = SPRITE_URLS.map((url) => {
      const img = new Image();
      img.src = url;
      return img;
    });

    const hashRandom = (x: number) => {
      const val = 43758.5453 * Math.sin(127.1 * x + 311.7);
      return val - Math.floor(val);
    };

    const drawFrame = () => {
      ctxs.forEach((ctx) => {
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
      });

      pedestrians.forEach((p) => {
        const progress = p.phase + (time * p.speed) / 10;
        const cycle = Math.floor(progress);
        const subProgress = progress - cycle;
        const spriteIndex = (p.cell + 37 * cycle) % 105;
        const img = images[Math.floor(spriteIndex / 15)];

        if (!img || !img.naturalWidth) return;

        const colW = img.naturalWidth / 5;
        const rowH = img.naturalHeight / 3;
        const cellInSheet = spriteIndex % 15;

        const posX = (1 === p.direction ? subProgress : 1 - subProgress) * trackSpan - maxW;
        const bobbing = (1 - Math.cos((time * p.speed + 10 * p.phase) * Math.PI * 4)) * 4.5;
        const scale = crowdScales[spriteIndex]?.scale ?? 1;

        const ctx = ctxs[p.layer];
        if (!ctx) return;

        ctx.save();
        ctx.translate(posX, p.baseline + p.h * (1 - scale) - bobbing);
        ctx.scale(p.direction, 1);
        ctx.drawImage(
          img,
          (cellInSheet % 5) * colW,
          Math.floor(cellInSheet / 5) * rowH,
          colW,
          rowH,
          (-p.w * scale) / 2,
          0,
          p.w * scale,
          p.h * scale
        );
        ctx.restore();
      });
    };

    const loop = (timestamp: number) => {
      if (lastTime) {
        time += Math.min((timestamp - lastTime) / 1000, 0.05);
      }
      lastTime = timestamp;
      drawFrame();
      animId = requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      cancelAnimationFrame(animId);
      animId = 0;
      lastTime = 0;
      if (loaded && !unmounted) {
        drawFrame();
        if (
          isIntersecting &&
          !document.hidden &&
          !syncRef.current.paused &&
          !syncRef.current.reduced
        ) {
          animId = requestAnimationFrame(loop);
        }
      }
    };

    syncRef.current.sync = syncLoop;

    const setupDimensions = () => {
      if (!loaded || unmounted) return;
      const clientW = scene.clientWidth;
      const clientH = scene.clientHeight;
      if (w === clientW && h === clientH) return;

      w = clientW;
      h = clientH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const portrait = scene.querySelector('img');
      const portraitH = portrait ? portrait.getBoundingClientRect().height : 260;

      canvases.forEach((c) => {
        if (!c) return;
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      });

      const isWide = w >= 600;
      const scaleFactor = Math.min(1, portraitH / 310);
      const ratio = w / (1440 * scaleFactor);

      const counts = isWide
        ? [25, 16]
        : [Math.max(9, Math.round(25 * ratio)), Math.max(6, Math.round(16 * ratio))];
      const total = counts.reduce((a, b) => a + b, 0);

      pedestrians = Array.from({ length: total }, (_, i) => {
        const group = i < counts[0] ? 0 : 1;
        const subIndex = i - (group === 0 ? 0 : counts[0]);
        const groupCount = counts[group];
        const height =
          (1 === group ? 250 + 30 * hashRandom(i + 8) : 170 + 35 * hashRandom(i + 8)) *
          scaleFactor;
        const baseline =
          0 === group
            ? h - portraitH - 12 + 24 * hashRandom(i + 4)
            : h - height + 30 * scaleFactor + 15 * hashRandom(i + 4);
        const cell = (37 * Math.floor((105 * i) / total)) % 105;
        const speed = [0.7, 1.05][group] * (0.88 + 0.24 * hashRandom(i + 97));

        return {
          cell,
          layer: +(group > 0 || subIndex % 3 === 0),
          h: height,
          w: 0.8 * height,
          baseline,
          speed,
          phase: (subIndex + 0.85 * hashRandom(i + 41)) / groupCount,
          direction: 1 === group ? -1 : 1,
        };
      }).sort((a, b) => a.baseline - b.baseline);

      maxW = Math.max(...pedestrians.map((p) => p.w));
      trackSpan = w + 2 * maxW;

      syncLoop();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = entry.isIntersecting;
        syncLoop();
      },
      { rootMargin: '80px' }
    );
    io.observe(scene);

    const ro = new ResizeObserver(setupDimensions);
    ro.observe(scene);

    document.addEventListener('visibilitychange', syncLoop);

    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        if (unmounted) return;
        loaded = true;
        setupDimensions();
        setReady(true);
      })
      .catch(() => {
        // decode error fallback
        loaded = true;
        setupDimensions();
        setReady(true);
      });

    return () => {
      unmounted = true;
      cancelAnimationFrame(animId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      syncRef.current.sync = () => {};
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      {/* Top Nav & Branding */}
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#282828]">
          <div className="md:col-span-5 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-[#f8f7f4]">
              {t.footer.identityTitle}
            </h2>
            <p className="text-sm text-[#b5b5b5] whitespace-pre-line leading-relaxed">
              {t.footer.identitySubtitle}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#b5b5b5] mb-3">
              {t.footer.exploreTitle}
            </p>
            <nav className="grid grid-cols-2 gap-2 text-sm">
              <a href="#about" className="text-[#f8f7f4] hover:underline py-1">
                {t.nav.about}
              </a>
              <a href="#skills" className="text-[#f8f7f4] hover:underline py-1">
                {t.nav.skills}
              </a>
              <a href="#projects" className="text-[#f8f7f4] hover:underline py-1">
                {t.nav.projects}
              </a>
              <a href="#experience" className="text-[#f8f7f4] hover:underline py-1">
                {t.nav.experience}
              </a>
              <a href="#contact" className="text-[#f8f7f4] hover:underline py-1">
                {t.nav.contact}
              </a>
            </nav>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#b5b5b5]">
              {t.footer.contactTitle}
            </p>
            {import.meta.env.VITE_EMAIL && (
              <a
                href={`mailto:${import.meta.env.VITE_EMAIL}`}
                className="wave-target inline-flex items-center gap-1.5 text-sm font-semibold text-[#f8f7f4] hover:underline"
              >
                <WaveText>{import.meta.env.VITE_EMAIL}</WaveText>
                <ArrowUpRight size={15} />
              </a>
            )}
            <p className="text-xs text-[#b5b5b5] pt-3">{t.footer.copyright}</p>
          </div>
        </div>

        {/* Finale Heading */}
        <div className="flex items-center justify-between pt-8 pb-4">
          <p className="text-2xl sm:text-3xl font-bold text-[#f8f7f4] tracking-tight">
            {t.footer.finaleText}
          </p>
          <a
            href="#"
            onClick={scrollToTop}
            className="wave-target inline-flex items-center gap-2 text-xs font-semibold text-[#f8f7f4] hover:underline min-h-[44px] px-3 py-2"
          >
            <WaveText>{t.footer.backToTop}</WaveText>
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      {/* Dual Canvas Crowd Scene Button */}
      <div className="wrap w-full my-4">
        <button
          ref={sceneRef}
          type="button"
          onClick={() => setPaused(!paused)}
          className="footer-crowd-scene group relative shadow-2xl"
          aria-label={t.footer.crowdLabel}
          aria-pressed={paused || reducedMotion}
          data-ready={ready}
        >
          {/* Giant Background Word */}
          <span className="footer-crowd-name" aria-hidden="true">
            DIKA.
          </span>

          {/* Back Canvas Layer */}
          <canvas ref={backCanvasRef} className="footer-crowd-layer footer-crowd-back" aria-hidden="true" />

          {/* Standing Portrait */}
          <img
            src="/footer/bengaluru/dika-standing.webp"
            alt=""
            width="375"
            height="1400"
            loading="lazy"
            className="footer-crowd-portrait"
          />

          {/* Front Canvas Layer */}
          <canvas ref={frontCanvasRef} className="footer-crowd-layer footer-crowd-front" aria-hidden="true" />

          {/* Interactive Pause indicator overlay badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/60 backdrop-blur-sm text-[10px] text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
            {paused
              ? (lang === 'id' ? '▶ Lanjut' : '▶ Resume')
              : (lang === 'id' ? '⏸ Jeda' : '⏸ Pause')}
          </div>
        </button>

        <div className="pt-3 pb-6 flex justify-between text-[11px] text-[#b5b5b5]">
          <span>{t.footer.crowdSubtext}</span>
          {import.meta.env.VITE_WHATSAPP_NUMBER && (
            <span>WhatsApp: {import.meta.env.VITE_WHATSAPP_NUMBER}</span>
          )}
        </div>
      </div>
    </footer>
  );
};
