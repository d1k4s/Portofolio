import React, { useEffect, useRef } from 'react';

// GLSL ES 1.0 Shaders
const VERT_SRC = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = 0.5 * (position + 1.0);
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;

uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec3 uPointer; // x, y, active (0..1)
uniform float uTime;
uniform vec4 uWaves[6]; // x, y, startTime, strength
uniform float uDark; // 1.0 for dark mode, 0.0 for light mode

// Pseudo-random & smooth fbm noise
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p *= 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 st = gl_FragCoord.xy / uResolution.xy;
  st.y = 1.0 - st.y; // Match screen coordinate system

  // Scale down repeating coordinates so text appears significantly LARGER and sharper
  vec2 atlasUv = fract(st * vec2(1.15, 1.35) + vec2(0.0, uTime * 0.003));
  float codeGlyph = texture2D(uAtlas, atlasUv).r;

  // Background subtle noise cloud
  float cloud = fbm(st * 3.5 + vec2(uTime * 0.02, -uTime * 0.015));

  // Pointer hover calculation
  vec2 ptrPos = uPointer.xy / uResolution.xy;
  float distToMouse = distance(st * vec2(uResolution.x / uResolution.y, 1.0),
                               ptrPos * vec2(uResolution.x / uResolution.y, 1.0));

  // Mouse radial aura reveal (larger radius and clean visibility)
  float hoverAura = smoothstep(0.48, 0.0, distToMouse) * uPointer.z;
  float hoverCore = smoothstep(0.18, 0.0, distToMouse) * uPointer.z;

  // Click & fast movement ripples
  float rippleVal = 0.0;
  for (int i = 0; i < 6; i++) {
    float age = uTime - uWaves[i].z;
    if (age > 0.0 && age < 2.0) {
      vec2 wPos = uWaves[i].xy / uResolution.xy;
      float wDist = distance(st * vec2(uResolution.x / uResolution.y, 1.0),
                             wPos * vec2(uResolution.x / uResolution.y, 1.0));
      float currentRadius = age * 0.45;
      float ring = smoothstep(0.06, 0.0, abs(wDist - currentRadius));
      float fade = max(0.0, 1.0 - (age / 2.0)) * uWaves[i].w;
      rippleVal += ring * fade;
    }
  }

  // Baseline resting visibility so code is always legibly visible, then blooms on hover
  float baseline = 0.16;
  float reveal = clamp(baseline + hoverAura * 1.5 + hoverCore * 0.8 + rippleVal * 0.95 + cloud * 0.08, 0.0, 1.0);
  
  // Glyph intensity
  float glyphIntensity = codeGlyph * reveal;

  // Exact theme canvas colors
  vec3 lightBg = vec3(0.968, 0.957, 0.941); // #f7f4f0
  vec3 lightInk = vec3(0.08, 0.08, 0.08);   // #141414
  vec3 darkBg = vec3(0.09, 0.09, 0.086);     // #171716
  vec3 darkInk = vec3(0.96, 0.95, 0.94);     // #f5f4f0

  vec3 bgColor = mix(lightBg, darkBg, uDark);
  vec3 inkColor = mix(lightInk, darkInk, uDark);

  // Slight bloom under active mouse core
  vec3 accentGlow = mix(vec3(0.0, 0.0, 0.0), vec3(1.0, 1.0, 1.0), uDark);

  vec3 finalColor = mix(bgColor, inkColor, glyphIntensity * 0.85);
  finalColor += accentGlow * hoverCore * 0.15;

  gl_FragColor = vec4(finalColor, 1.0);
}
`;

// Real verified code & biography data of Dwi Nafis Mahardika (exact like aswinpanengal.me)
const REAL_ENGINEER_CODE = [
  'const dwi = {',
  '  name: "<Full Stack Developer/>",',
  '  role: "Full Stack Developer & AI Engineer",',
  '  focus: ["Edge Computer Vision", "Offline-First Mobile", "High-Throughput APIs"],',
  '  experience: [',
  '    { role: "Full Stack Engineer & Data Specialist", org: "BPS Jember", status: "Recent" },',
  '    { role: "Independent Software Consultant", clients: "Commercial Enterprise", status: "Active" }',
  '  ],',
  '  education: {',
  '    degree: "Applied Bachelor in Informatics Engineering",',
  '    institution: "State Polytechnic of Jember (POLIJE)",',
  '    focus: "Distributed Systems & Machine Learning"',
  '  },',
  '  projects: {',
  '    AsliWangiPOS: "Low-latency offline-first SQLite sync engine & thermal printing",',
  '    IndustrialDefectInspector: "60 FPS real-time conveyor anomaly detection with YOLOv8",',
  '    SmartAnalyticsHub: "Automated regional data ETL pipeline & statistical dashboard"',
  '  },',
  '  skills: {',
  '    "Mobile & Frontend": ["Flutter", "Dart", "BLoC", "React", "TypeScript", "Tailwind CSS"],',
  '    "AI & Computer Vision": ["Python", "PyTorch", "YOLOv8", "OpenCV", "TensorRT", "Pandas"],',
  '    "Backend & Cloud": ["FastAPI", "Laravel", "PostgreSQL", "SQLite", "Redis", "Docker"]',
  '  },',
  '  contact: { email: "REDACTED@example.com", phone: "+62 000 0000 0000", github: "REDACTED" }',
  '};',
  '',
  'export default function Portfolio() {',
  '  return <main className="portfolio-stage">{/* Clean deterministic render */}</main>;',
  '}',
];

export const GlyphBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });

    if (!gl) return;

    // 1. Generate High-Res Offscreen Code Atlas Texture (Large clear typography 24px)
    const atlasCanvas = document.createElement('canvas');
    atlasCanvas.width = 1536;
    atlasCanvas.height = 1536;
    const actx = atlasCanvas.getContext('2d');
    if (actx) {
      actx.fillStyle = '#000000';
      actx.fillRect(0, 0, 1536, 1536);
      actx.font = 'bold 24px "Space Grotesk", Consolas, monospace';
      actx.fillStyle = '#ffffff';
      actx.textBaseline = 'top';

      let y = 28;
      for (let i = 0; i < 48; i++) {
        const line = REAL_ENGINEER_CODE[i % REAL_ENGINEER_CODE.length];
        actx.fillText(line, 24, y);
        y += 36;
        if (y > 1500) break;
      }
    }

    // 2. Compile WebGL Shaders & Program
    const createShader = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = createShader(gl.VERTEX_SHADER, VERT_SRC);
    const fragShader = createShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // 3. Fullscreen Quad Buffer
    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const posAttr = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    // 4. Create and upload Atlas Texture
    const atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);

    // Uniform locations
    const uResLoc = gl.getUniformLocation(program, 'uResolution');
    const uPointerLoc = gl.getUniformLocation(program, 'uPointer');
    const uTimeLoc = gl.getUniformLocation(program, 'uTime');
    const uWavesLoc = gl.getUniformLocation(program, 'uWaves');
    const uDarkLoc = gl.getUniformLocation(program, 'uDark');

    // State
    let animId = 0;
    let width = 0;
    let height = 0;
    let startTime = performance.now();
    let isVisible = true;

    const pointer = {
      targetX: window.innerWidth * 0.5,
      targetY: window.innerHeight * 0.45,
      currentX: window.innerWidth * 0.5,
      currentY: window.innerHeight * 0.45,
      active: 0,
      targetActive: 0,
    };

    const waves: { x: number; y: number; time: number; strength: number }[] = [];
    for (let i = 0; i < 6; i++) {
      waves.push({ x: 0, y: 0, time: -100, strength: 0 });
    }
    let waveIdx = 0;

    const addWave = (x: number, y: number, strength = 1.0) => {
      const now = (performance.now() - startTime) / 1000;
      waves[waveIdx] = { x, y, time: now, strength };
      waveIdx = (waveIdx + 1) % 6;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || window.innerHeight;

      const baseDpr = window.devicePixelRatio || 1;
      const budgetDpr = Math.min(baseDpr, 1.5, Math.sqrt(1500000 / Math.max(1, width * height)));
      const dpr = Math.max(1, budgetDpr);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (canvas.width / rect.width);
      const y = (e.clientY - rect.top) * (canvas.height / rect.height);
      pointer.targetX = x;
      pointer.targetY = y;
      pointer.targetActive = 1.0;

      const dx = pointer.targetX - pointer.currentX;
      const dy = pointer.targetY - pointer.currentY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 80) {
        addWave(x, y, 0.4);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (canvas.width / rect.width);
      const y = (e.clientY - rect.top) * (canvas.height / rect.height);
      addWave(x, y, 1.0);
    };

    const handlePointerLeave = () => {
      pointer.targetActive = 0.0;
    };

    const parentEl = canvas.parentElement || window;
    parentEl.addEventListener('mousemove', handlePointerMove as EventListener);
    parentEl.addEventListener('mousedown', handlePointerDown as EventListener);
    parentEl.addEventListener('mouseleave', handlePointerLeave as EventListener);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const render = () => {
      if (isVisible) {
        const now = (performance.now() - startTime) / 1000;

        pointer.currentX += (pointer.targetX - pointer.currentX) * 0.15;
        pointer.currentY += (pointer.targetY - pointer.currentY) * 0.15;
        pointer.active += (pointer.targetActive - pointer.active) * 0.08;

        gl.useProgram(program);

        gl.uniform2f(uResLoc, canvas.width, canvas.height);
        gl.uniform3f(uPointerLoc, pointer.currentX, pointer.currentY, pointer.active);
        gl.uniform1f(uTimeLoc, now);

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark' ? 1.0 : 0.0;
        gl.uniform1f(uDarkLoc, isDark);

        const waveData = new Float32Array(24);
        for (let i = 0; i < 6; i++) {
          waveData[i * 4] = waves[i].x;
          waveData[i * 4 + 1] = waves[i].y;
          waveData[i * 4 + 2] = waves[i].time;
          waveData[i * 4 + 3] = waves[i].strength;
        }
        gl.uniform4fv(uWavesLoc, waveData);

        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      parentEl.removeEventListener('mousemove', handlePointerMove as EventListener);
      parentEl.removeEventListener('mousedown', handlePointerDown as EventListener);
      parentEl.removeEventListener('mouseleave', handlePointerLeave as EventListener);
      observer.disconnect();
      gl.deleteTexture(atlasTex);
      gl.deleteBuffer(quadBuffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className="glyph-background" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
};
