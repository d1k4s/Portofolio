import React, { useEffect, useRef } from 'react';

// GLSL ES 1.0 Shaders (Exact aswinpanengal.me engine)
const VERT_SRC = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
uniform sampler2D atlas;
uniform vec2 size;
uniform vec2 cell;
uniform float dpr;
uniform float count;
uniform float time;
uniform float rest;
uniform float haze;
uniform float hoverInk;
uniform vec3 pointer;
uniform float activity;
uniform vec2 drift;
uniform vec3 color;
uniform vec3 accent;
uniform vec4 waves[12];
uniform vec4 trail[8];

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float smoothNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float clouds(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  for (int i = 0; i < 4; i++) {
    v += a * smoothNoise(p);
    p = p * 2.02 + vec2(17.1, 9.4);
    a *= 0.5;
  }
  return v;
}

float outline(float kind, float angle, float phase) {
  if (kind < 0.5) return 1.0;
  if (kind < 1.5) {
    float s = sin(angle);
    float c = cos(angle);
    return (2.0 - 2.0 * s + s * sqrt(abs(c)) / (s + 1.4)) * 0.42;
  }
  return 1.0 + 0.14 * sin(3.0 * angle + phase) + 0.08 * sin(5.0 * angle - phase * 1.3);
}

void main() {
  vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  vec2 index = floor(pixel / cell);
  vec2 point = (index + 0.5) * cell / dpr;

  float ring = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 a = waves[i * 2];
    vec4 b = waves[i * 2 + 1];
    if (a.w <= 0.0) continue;
    vec2 v = point - a.xy;
    float angle = atan(-v.y, v.x);
    float shape = mix(1.0, outline(b.x, angle, b.z), b.y);
    shape *= 1.0 + 0.07 * sin(3.0 * angle + b.z + b.w) + 0.05 * sin(5.0 * angle - b.z * 1.7 - b.w * 1.3) + 0.03 * sin(9.0 * angle + b.w * 2.1);
    float d = length(v) - a.z * shape;
    float k = d > 0.0 ? d / 14.0 : d / 42.0;
    ring = max(ring, exp(-k * k) * a.w);
  }

  float focus = length((point - pointer.xy) / vec2(86.0, 48.0));
  float hover = pointer.z * (1.0 - smoothstep(0.12, 1.0, focus));
  for (int i = 0; i < 8; i++) {
    vec4 t = trail[i];
    if (t.w <= 0.0) continue;
    vec2 v = point - t.xy;
    hover += t.w * exp(-dot(v, v) / (2.0 * t.z * t.z));
  }
  hover = min(hover, 1.0);

  mat2 turn = mat2(0.82, 0.57, -0.57, 0.82);
  vec2 q = turn * (point - drift);
  float blob = smoothNoise(vec2(q.x / 140.0, q.y / 80.0) + vec2(time * 0.04, 0.0)) * 0.62
    + smoothNoise(vec2(q.x / 62.0, q.y / 36.0) + vec2(3.7, time * 0.06)) * 0.38;
  float grain = smoothNoise(vec2(q.x / 30.0, q.y / 14.0) + vec2(time * 0.2, 7.3));
  float cloud = blob * (0.82 + 0.24 * grain);
  float mask = pow(smoothstep(0.47 - 0.2 * activity, 0.84, cloud), 2.6);

  float ink = texture2D(atlas, pixel / size).a;

  // Quiet islands of code remain visible even without pointer movement
  vec2 viewport = size / dpr;
  vec2 patchSize = vec2(min(110.0, viewport.x * 0.23), 38.0);
  vec2 a = (point - viewport * vec2(0.16, 0.22)) / patchSize;
  vec2 b = (point - viewport * vec2(0.83, 0.36)) / patchSize;
  vec2 c = (point - viewport * vec2(0.22, 0.77)) / patchSize;
  vec2 d = (point - viewport * vec2(0.84, 0.82)) / patchSize;
  float idle = max(
    max(exp(-dot(a, a)) * (0.8 + 0.15 * sin(time * 0.18)),
        exp(-dot(b, b)) * (0.8 + 0.15 * sin(time * 0.18 + 1.6))),
    max(exp(-dot(c, c)) * (0.8 + 0.15 * sin(time * 0.18 + 3.2)),
        exp(-dot(d, d)) * (0.8 + 0.15 * sin(time * 0.18 + 4.8)))
  );
  float grey = ink * clamp(rest + 0.075 * idle + haze * mask * (1.0 + 0.3 * activity) + hoverInk * hover * (0.9 + 0.1 * mask), 0.0, 1.0);
  float blue = ink * ring * 0.10;
  float alpha = grey + blue - grey * blue;
  vec3 tint = color * grey * (1.0 - blue) + accent * blue;
  gl_FragColor = vec4(tint, alpha);
}
`;

// Verified engineer code representation (No AI slop, concrete facts)
const CODE_SOURCE = `const dwiNafis = {
  name: "Dwi Nafis Mahardika",
  role: "Full Stack Developer & AI Engineer",
  focus: ["Edge Computer Vision", "Offline First Mobile", "Web Platforms"],
  experience: [
    { role: "Project Lead & Developer", org: "Asli Wangi Parfume", tech: "Flutter, Provider, Supabase, ESC/POS" },
    { role: "Mobile & Desktop App Developer", org: "Sari Wangi Parfume", tech: "Flutter, Supabase, Electron.js" },
    { role: "Mobile Game Developer", org: "Studyo.io", tech: "Flutter, Dart, 2D Physics" },
    { role: "AI & Web Platform Developer", org: "PT DataIns X BRIN", tech: "Laravel, Random Forest" },
    { role: "AI & Computer Vision Engineer", org: "CV Sultan Farm MSIB", tech: "Python, YOLOv8, Raspberry Pi" }
  ],
  education: {
    degree: "Bachelor of Applied Science in Informatics",
    institution: "State Polytechnic of Jember (POLIJE)",
    focus: "Distributed Systems & Computer Vision"
  },
  projects: {
    AsliWangiPOS: "SQLite sync engine that works offline with ESC/POS printing",
    SariWangiInventory: "Live stock tracking across mobile and desktop",
    SmartAgri: "Crop planning platform with Random Forest predictions",
    SultanFarm: "IoT livestock monitoring with live investor dashboard"
  },
  skills: {
    mobile: ["Flutter", "Dart", "BLoC", "Riverpod", "SQLite"],
    web: ["React", "TypeScript", "Tailwind CSS", "Vite", "Next.js"],
    aiAndVision: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
    backend: ["FastAPI", "Laravel", "PostgreSQL", "Supabase"]
  },
  contact: {
    email: "${import.meta.env.VITE_EMAIL || ""}",
    whatsapp: "${import.meta.env.VITE_WHATSAPP_NUMBER || ""}",
    github: "${import.meta.env.VITE_GITHUB_URL || ""}"
  }
};

export default function Portfolio() {
  return <main className="portfolio-stage" />;
}`;

interface GlyphBackgroundProps {
  className?: string;
  fontSize?: number;
  interactive?: boolean;
}

export const GlyphBackground: React.FC<GlyphBackgroundProps> = ({
  className = '',
  fontSize = 12,
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });
    if (!gl) return;

    const shadersToDelete: WebGLShader[] = [];
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      shadersToDelete.push(s);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };

    const vert = compile(gl.VERTEX_SHADER, VERT_SRC);
    const frag = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram();

    if (!vert || !frag || !prog) {
      shadersToDelete.forEach((s) => gl.deleteShader(s));
      if (prog) gl.deleteProgram(prog);
      return;
    }

    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      shadersToDelete.forEach((s) => gl.deleteShader(s));
      gl.deleteProgram(prog);
      return;
    }

    gl.useProgram(prog);

    // Quad Buffer
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const posLoc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Texture setup
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uniformKeys = [
      'atlas', 'size', 'cell', 'dpr', 'time', 'rest', 'haze', 'hoverInk',
      'pointer', 'activity', 'drift', 'color', 'accent', 'waves[0]', 'trail[0]',
    ] as const;

    const uniforms = Object.fromEntries(
      uniformKeys.map((k) => [k, gl.getUniformLocation(prog, k)])
    ) as Record<string, WebGLUniformLocation | null>;

    gl.uniform1i(uniforms.atlas, 0);
    gl.uniform1f(uniforms.rest, 0.025);
    gl.uniform1f(uniforms.haze, 0.08);
    gl.uniform1f(uniforms.hoverInk, 0.38);

    const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const atlasCanvas = document.createElement('canvas');
    const actx = atlasCanvas.getContext('2d');
    const probeCanvas = document.createElement('canvas');
    const pctx = probeCanvas.getContext('2d');

    let wPx = 0;
    let hPx = 0;
    let dpr = 1;
    let time = 0;
    let lastTime = 0;
    let rAFId = 0;
    let isIntersecting = false;
    let isDisposed = false;
    let isFallback = false;

    let pointerPos: { x: number; y: number } | null = null;
    let pointerRaw: { x: number; y: number } | null = null;
    let waveList: Array<{ x: number; y: number; at: number }> = [];
    let trailList: Array<{ x: number; y: number; at: number }> = [];

    const waveBuffer = new Float32Array(48);
    const trailBuffer = new Float32Array(32);

    const updateColorUniforms = () => {
      if (!pctx) return;
      pctx.fillStyle = getComputedStyle(container).color || '#141414';
      pctx.fillRect(0, 0, 1, 1);
      const pixel = pctx.getImageData(0, 0, 1, 1).data;
      const r = pixel[0] / 255;
      const g = pixel[1] / 255;
      const b = pixel[2] / 255;
      gl.uniform3f(uniforms.color, r, g, b);
      gl.uniform3f(uniforms.accent, r, g, b);
    };

    const render = () => {
      if (isDisposed || isFallback || !wPx || !hPx) return;

      waveBuffer.fill(0);
      waveList = waveList.filter((e) => time - e.at < 4);
      waveList.forEach((e, idx) => {
        const dt = time - e.at;
        const radius = (420 * dt) / (1 + 0.4 * dt);
        const amp = Math.min(1, dt / 0.08) * Math.exp(-dt / 1.3) * Math.min(1, (4 - dt) / 0.5);
        waveBuffer.set([e.x, e.y, radius, amp, 0, 0, 0, 0], 8 * idx);
      });

      trailBuffer.fill(0);
      trailList = trailList.filter((e) => time - e.at < 0.45);
      trailList.forEach((e, idx) => {
        const dt = (time - e.at) / 0.45;
        trailBuffer.set([e.x, e.y, 28, 0.18 * Math.pow(1 - dt, 2)], 4 * idx);
      });

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform2f(uniforms.cell, 8 * dpr, 18 * dpr);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform1f(uniforms.time, time);
      gl.uniform3f(
        uniforms.pointer,
        pointerPos?.x ?? -1000,
        pointerPos?.y ?? -1000,
        pointerPos ? 1 : 0
      );
      gl.uniform1f(uniforms.activity, trailList.length / 8);
      gl.uniform2f(uniforms.drift, -8 * time, 4 * time);
      gl.uniform4fv(uniforms['waves[0]'], waveBuffer);
      gl.uniform4fv(uniforms['trail[0]'], trailBuffer);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const rebuildAtlas = () => {
      if (isDisposed || isFallback || !actx) return;
      const rect = container.getBoundingClientRect();
      wPx = rect.width;
      hPx = rect.height;
      if (wPx <= 0 || hPx <= 0) return;

      const baseDpr = window.devicePixelRatio || 1;
      dpr = Math.min(baseDpr, 1.5, Math.sqrt(1500000 / Math.max(1, wPx * hPx)));

      canvas.width = atlasCanvas.width = Math.max(1, Math.round(wPx * dpr));
      canvas.height = atlasCanvas.height = Math.max(1, Math.round(hPx * dpr));

      actx.scale(dpr, dpr);
      actx.fillStyle = 'white';
      actx.font = `400 ${fontSize}px ${getComputedStyle(container).fontFamily || 'sans-serif'}`;
      actx.textBaseline = 'top';

      const lineH = 1.7 * fontSize;
      const maxRows = Math.ceil(hPx / lineH);
      const cols = Math.max(1, Math.floor(wPx / 370));
      const colW = wPx / cols;

      const measureWidth = (str: string) => actx.measureText(str).width;
      const maxColTextW = Math.max(1, colW - 40);

      const wrappedLines = CODE_SOURCE.split('\n').flatMap((rawLine) => {
        const out: string[] = [];
        let curr = rawLine;
        let isIndent = false;
        while (curr && measureWidth(`${isIndent ? '  ' : ''}${curr}`) > maxColTextW) {
          const prefix = isIndent ? '  ' : '';
          let endIdx = curr.length;
          while (endIdx > 1 && measureWidth(prefix + curr.slice(0, endIdx)) > maxColTextW) {
            endIdx--;
          }
          const lastSpace = curr.lastIndexOf(' ', endIdx);
          if (lastSpace > endIdx / 2) endIdx = lastSpace;
          out.push(prefix + curr.slice(0, endIdx));
          curr = curr.slice(endIdx).trimStart();
          isIndent = true;
        }
        return [...out, `${isIndent && curr ? '  ' : ''}${curr}`];
      });

      for (let c = 0; c < cols; c++) {
        actx.save();
        actx.beginPath();
        actx.rect(c * colW + 20, 0, colW - 40, hPx);
        actx.clip();
        const startY = wPx <= 700 ? 112 : 12;
        for (let r = 0; r < maxRows; r++) {
          const line = wrappedLines[(r + c * maxRows) % wrappedLines.length];
          actx.fillText(line, c * colW + 20, startY + r * lineH);
        }
        actx.restore();
      }

      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);

      updateColorUniforms();
      render();
      container.dataset.renderer = 'webgl';
    };

    const loop = (now: number) => {
      if (now - lastTime >= 1000 / 30) {
        time += lastTime ? Math.min((now - lastTime) / 1000, 0.064) : 0;
        lastTime = now;
        render();
      }
      rAFId = requestAnimationFrame(loop);
    };

    const syncPlayback = () => {
      cancelAnimationFrame(rAFId);
      rAFId = 0;
      lastTime = 0;

      const active = isIntersecting && !document.hidden && !reducedMotionMQ.matches && !isFallback;
      container.dataset.animated = String(active);

      if (active) {
        rAFId = requestAnimationFrame(loop);
      } else {
        waveList = [];
        trailList = [];
        if (!isIntersecting || document.hidden) pointerPos = null;
        if (isIntersecting && !document.hidden) render();
      }
    };

    const getLocalCoords = (e: MouseEvent | PointerEvent) => {
      const rect = container.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, at: time };
    };

    const updatePointerPos = () => {
      const rect = container.getBoundingClientRect();
      const relX = (pointerRaw?.x ?? -1000) - rect.left;
      const relY = (pointerRaw?.y ?? -1000) - rect.top;
      pointerPos =
        pointerRaw && relX >= 0 && relX <= rect.width && relY >= 0 && relY <= rect.height
          ? { x: relX, y: relY }
          : null;
      if (reducedMotionMQ.matches) render();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || !isIntersecting) return;
      pointerRaw = e.pointerType === 'touch' ? null : { x: e.clientX, y: e.clientY };
      updatePointerPos();

      if (reducedMotionMQ.matches) return;

      const pt = getLocalCoords(e);
      const last = trailList[trailList.length - 1];
      if (
        pt.x < 0 ||
        pt.x > wPx ||
        pt.y < 0 ||
        pt.y > hPx ||
        (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 14)
      ) {
        return;
      }
      trailList = [...trailList.slice(-7), pt];
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!interactive || reducedMotionMQ.matches || !isIntersecting) return;
      const pt = getLocalCoords(e);
      if (pt.x >= 0 && pt.x <= wPx && pt.y >= 0 && pt.y <= hPx) {
        waveList = [...waveList.slice(-5), pt];
      }
    };

    const handlePointerLeave = () => {
      pointerRaw = null;
      pointerPos = null;
      if (reducedMotionMQ.matches) render();
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isFallback = true;
      container.dataset.renderer = 'fallback';
      syncPlayback();
    };

    const resizeObserver = new ResizeObserver(rebuildAtlas);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      syncPlayback();
    });
    intersectionObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      updateColorUniforms();
      render();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('pointermove', handlePointerMove, { passive: true, capture: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
    window.addEventListener('scroll', updatePointerPos, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    reducedMotionMQ.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);

    rebuildAtlas();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isDisposed) rebuildAtlas();
      });
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rAFId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove, true);
      window.removeEventListener('pointerdown', handlePointerDown, true);
      window.removeEventListener('scroll', updatePointerPos);
      window.removeEventListener('blur', handlePointerLeave);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      reducedMotionMQ.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);

      gl.deleteTexture(tex);
      gl.deleteBuffer(quad);
      gl.deleteProgram(prog);
      shadersToDelete.forEach((s) => gl.deleteShader(s));
    };
  }, [fontSize, interactive]);

  return (
    <div
      ref={containerRef}
      className={`glyph-background hero-code-background ${className}`}
      data-slot="glyph-background"
      aria-hidden="true"
    >
      <pre className="glyph-code-fallback">{CODE_SOURCE}</pre>
      <canvas ref={canvasRef} />
    </div>
  );
};
