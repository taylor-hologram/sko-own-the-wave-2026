/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import Reveal from 'reveal.js';

/* ─────────────────────────────────────────────
   PARTICLE FIELD — Holographic data points drifting upward
   Persistent across ALL slides.
   ───────────────────────────────────────────── */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrame = useRef<number>(0);
  const particlesRef = useRef<{
    x: number; y: number; z: number;
    vx: number; vy: number;
    size: number; alpha: number;
    hue: number; // 0 = lime, 1 = teal, 2 = white
    pulseOffset: number;
    char: string;
  }[]>([]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width = window.innerWidth;
    const H = canvas.height = window.innerHeight;
    const t = performance.now() * 0.001;

    ctx.clearRect(0, 0, W, H);

    // Initialize particles on first frame
    if (particlesRef.current.length === 0) {
      const chars = ['0', '1', '•', '◦', '⬡', '△', '+', '×', '○'];
      for (let i = 0; i < 60; i++) {
        particlesRef.current.push({
          x: Math.random() * W,
          y: Math.random() * H,
          z: 0.3 + Math.random() * 0.7,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -(0.15 + Math.random() * 0.45),
          size: 6 + Math.random() * 10,
          alpha: 0.08 + Math.random() * 0.18,
          hue: Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2,
          pulseOffset: Math.random() * Math.PI * 2,
          char: chars[Math.floor(Math.random() * chars.length)],
        });
      }
    }

    particlesRef.current.forEach(p => {
      // Update position
      p.x += p.vx + Math.sin(t * 0.5 + p.pulseOffset) * 0.15;
      p.y += p.vy * p.z;

      // Wrap around
      if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
      if (p.x < -20) p.x = W + 20;
      if (p.x > W + 20) p.x = -20;

      // Pulsing alpha
      const pulse = Math.sin(t * 1.5 + p.pulseOffset) * 0.5 + 0.5;
      const alpha = p.alpha * (0.4 + pulse * 0.6) * p.z;

      // Color selection
      let color: string;
      if (p.hue === 0) color = `rgba(182,255,0,${alpha})`;
      else if (p.hue === 1) color = `rgba(0,200,180,${alpha})`;
      else color = `rgba(255,255,255,${alpha * 0.7})`;

      const sz = p.size * p.z;

      // Draw character or dot
      if (sz > 8) {
        ctx.font = `${sz}px "Space Mono", monospace`;
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.fillText(p.char, p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      // Subtle glow for larger particles
      if (sz > 10 && p.hue !== 2) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sz * 1.5, 0, Math.PI * 2);
        const glow = p.hue === 0
          ? `rgba(182,255,0,${alpha * 0.15})`
          : `rgba(0,200,180,${alpha * 0.15})`;
        ctx.fillStyle = glow;
        ctx.fill();
      }
    });

    // Connection lines between close particles (data network effect)
    for (let i = 0; i < particlesRef.current.length; i++) {
      for (let j = i + 1; j < particlesRef.current.length; j++) {
        const a = particlesRef.current[i];
        const b = particlesRef.current[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const lineAlpha = (1 - dist / 120) * 0.04 * Math.min(a.z, b.z);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0,200,180,${lineAlpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animFrame.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animFrame.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animFrame.current);
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3,
        pointerEvents: 'none',
        opacity: 0.85,
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   WAVE CANVAS — Digital wave crashing ashore
   ───────────────────────────────────────────── */
function WaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrame = useRef<number>(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width = window.innerWidth;
    const H = canvas.height = window.innerHeight;
    const t = performance.now() * 0.001;

    ctx.clearRect(0, 0, W, H);

    // ── Shore / beach gradient at the bottom ──
    const shoreGrad = ctx.createLinearGradient(0, H * 0.75, 0, H);
    shoreGrad.addColorStop(0, 'rgba(0,4,15,0)');
    shoreGrad.addColorStop(0.5, 'rgba(0,20,30,0.15)');
    shoreGrad.addColorStop(1, 'rgba(0,40,50,0.25)');
    ctx.fillStyle = shoreGrad;
    ctx.fillRect(0, H * 0.75, W, H * 0.25);

    // ── Draw multiple wave layers (back to front) ──
    const layers = [
      { y: 0.68, amp: 28, freq: 0.0025, speed: 0.35, alpha: 0.04, color: '182,255,0' },
      { y: 0.72, amp: 35, freq: 0.002, speed: 0.5, alpha: 0.06, color: '182,255,0' },
      { y: 0.76, amp: 22, freq: 0.003, speed: 0.7, alpha: 0.05, color: '0,180,180' },
      { y: 0.78, amp: 40, freq: 0.0018, speed: 0.6, alpha: 0.08, color: '182,255,0' },
      { y: 0.82, amp: 18, freq: 0.004, speed: 0.9, alpha: 0.06, color: '0,200,160' },
      { y: 0.85, amp: 50, freq: 0.0015, speed: 0.45, alpha: 0.12, color: '182,255,0' },
      { y: 0.88, amp: 30, freq: 0.0028, speed: 0.8, alpha: 0.07, color: '0,180,180' },
    ];

    layers.forEach(layer => {
      ctx.beginPath();
      const baseY = H * layer.y;
      ctx.moveTo(0, H);

      for (let x = 0; x <= W; x += 2) {
        const y = baseY +
          Math.sin(x * layer.freq + t * layer.speed) * layer.amp +
          Math.sin(x * layer.freq * 2.3 + t * layer.speed * 1.4) * (layer.amp * 0.4) +
          Math.cos(x * layer.freq * 0.7 + t * layer.speed * 0.6) * (layer.amp * 0.3);
        ctx.lineTo(x, y);
      }

      ctx.lineTo(W, H);
      ctx.closePath();

      // Fill with gradient
      const grad = ctx.createLinearGradient(0, baseY - layer.amp, 0, H);
      grad.addColorStop(0, `rgba(${layer.color},${layer.alpha})`);
      grad.addColorStop(0.3, `rgba(${layer.color},${layer.alpha * 0.6})`);
      grad.addColorStop(1, `rgba(${layer.color},0)`);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    // ── Foam / spray particles — the "crash" ──
    const foamCount = 45;
    for (let i = 0; i < foamCount; i++) {
      const phase = (t * 0.3 + i * 2.47) % 8;
      if (phase > 3) continue; // only some particles visible at a time

      const px = (Math.sin(i * 73.7 + t * 0.15) * 0.5 + 0.5) * W;
      const baseY2 = H * 0.82;
      const py = baseY2 +
        Math.sin(px * 0.002 + t * 0.5) * 35 -
        phase * 18 -
        Math.random() * 4;
      const size = (1 - phase / 3) * 2.5 + Math.random() * 1.5;
      const alpha = (1 - phase / 3) * 0.25;

      ctx.beginPath();
      ctx.arc(px, py, size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(182,255,0,${alpha})`;
      ctx.fill();
    }

    // ── Glowing wave crest line ──
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(182,255,0,0.12)';
    ctx.lineWidth = 1.5;
    const crestY = H * 0.78;
    for (let x = 0; x <= W; x += 3) {
      const y = crestY +
        Math.sin(x * 0.002 + t * 0.5) * 35 +
        Math.sin(x * 0.005 + t * 0.8) * 12;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // ── Second crest highlight ──
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(0,200,180,0.06)';
    ctx.lineWidth = 1;
    const crest2Y = H * 0.72;
    for (let x = 0; x <= W; x += 3) {
      const y = crest2Y +
        Math.sin(x * 0.0025 + t * 0.35) * 25 +
        Math.cos(x * 0.004 + t * 0.6) * 10;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // ── Volumetric "underwater" glow at bottom ──
    const underwaterGrad = ctx.createRadialGradient(
      W * 0.5, H, 0,
      W * 0.5, H, H * 0.4
    );
    underwaterGrad.addColorStop(0, 'rgba(0,80,60,0.12)');
    underwaterGrad.addColorStop(0.5, 'rgba(0,60,80,0.06)');
    underwaterGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = underwaterGrad;
    ctx.fillRect(0, H * 0.6, W, H * 0.4);

    animFrame.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    animFrame.current = requestAnimationFrame(draw);

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrame.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="wave-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   SLIDE WAVE CANVAS — Embedded inside slide sections
   so it renders above Reveal.js backgrounds.
   Used on slide 1 (Title) and slide 11 (LFG).
   ───────────────────────────────────────────── */
function SlideWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrame = useRef<number>(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Match slide canvas dimensions (Reveal.js logical size)
    const W = 1440;
    const H = 900;
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;

    const t = performance.now() * 0.001;
    ctx.clearRect(0, 0, W, H);

    // ── DEEP OCEAN GRADIENT ──
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'rgba(0,4,15,0)');
    bg.addColorStop(0.38, 'rgba(0,8,22,0.30)');
    bg.addColorStop(0.65, 'rgba(0,18,35,0.65)');
    bg.addColorStop(1, 'rgba(0,32,25,0.90)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // ── COMPOUND WAVE y-VALUE ──
    const wy = (x: number, by: number, amp: number, freq: number, spd: number) =>
      by
      + Math.sin(x * freq - t * spd) * amp
      + Math.sin(x * freq * 2.3 - t * spd * 1.55 + 1.2) * (amp * 0.30)
      + Math.cos(x * freq * 0.65 - t * spd * 0.70 + 2.4) * (amp * 0.15);

    // ── WAVE LAYER HELPER ──
    const drawLayer = (
      baseY: number, amp: number, freq: number, spd: number,
      fillTop: string, fillBot: string, crestColor: string, crestW: number,
    ) => {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 3) ctx.lineTo(x, wy(x, baseY, amp, freq, spd));
      ctx.lineTo(W, H);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, baseY - amp * 2, 0, H);
      g.addColorStop(0, fillTop);
      g.addColorStop(1, fillBot);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.beginPath();
      for (let x = 0; x <= W; x += 3) {
        const y = wy(x, baseY, amp, freq, spd);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = crestColor;
      ctx.lineWidth = crestW;
      ctx.stroke();
    };

    // ── DISTANT SWELLS ──
    drawLayer(H * 0.40, 12, 0.0038, 0.33, 'rgba(0,160,140,0.18)', 'rgba(0,0,0,0)', 'rgba(0,200,180,0.28)', 1);
    drawLayer(H * 0.47, 16, 0.0029, 0.46, 'rgba(182,255,0,0.14)', 'rgba(0,0,0,0)', 'rgba(182,255,0,0.30)', 1.2);
    drawLayer(H * 0.54, 22, 0.0023, 0.60, 'rgba(0,140,120,0.22)', 'rgba(0,0,0,0)', 'rgba(0,210,175,0.38)', 1.5);

    // ── MID-GROUND ──
    drawLayer(H * 0.61, 32, 0.0019, 0.74, 'rgba(0,100,80,0.38)', 'rgba(0,0,0,0)', 'rgba(0,220,180,0.50)', 2);
    drawLayer(H * 0.68, 46, 0.0016, 0.54, 'rgba(182,255,0,0.25)', 'rgba(0,0,0,0)', 'rgba(182,255,0,0.55)', 2.5);

    // ── MAIN FOREGROUND WAVE — 7.5s break cycle ──
    const BP = 7.5;
    const bc = (t % BP) / BP;

    const buildAmt = bc > 0.42 && bc < 0.55 ? Math.sin(((bc - 0.42) / 0.13) * Math.PI) : 0;
    const crashAmt = bc >= 0.55 && bc < 0.73 ? (bc - 0.55) / 0.18 : 0;
    const foamAmt = bc >= 0.63 ? Math.min((bc - 0.63) / 0.18, 1) : 0;
    const foamFadeAmt = bc >= 0.86 ? (bc - 0.86) / 0.14 : 0;

    const mainBaseY = H * 0.74 - buildAmt * 55;
    const mainAmp = 64 + buildAmt * 40;
    const MF = 0.00135, MS = 1.08;
    const mainY = (x: number) => wy(x, mainBaseY, mainAmp, MF, MS);

    // Body fill
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 2) ctx.lineTo(x, mainY(x));
    ctx.lineTo(W, H);
    ctx.closePath();
    const mg = ctx.createLinearGradient(0, mainBaseY - mainAmp * 2.5, 0, H);
    mg.addColorStop(0, 'rgba(0,60,75,0.92)');
    mg.addColorStop(0.20, 'rgba(0,80,65,0.82)');
    mg.addColorStop(0.55, 'rgba(0,65,52,0.62)');
    mg.addColorStop(1, 'rgba(0,75,55,0.28)');
    ctx.fillStyle = mg;
    ctx.fill();

    // Glowing crest
    const crestA = 0.55 + buildAmt * 0.35 + crashAmt * 0.20;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 2) {
      const y = mainY(x);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(182,255,0,${crestA})`;
    ctx.lineWidth = 3.5 + buildAmt * 3.5;
    ctx.shadowColor = 'rgba(182,255,0,1.0)';
    ctx.shadowBlur = 28 + buildAmt * 48;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // ── BREAKING CURL ARCS ──
    if (crashAmt > 0.08) {
      const breakX = W * Math.min(crashAmt * 1.05, 1);
      for (let x = 0; x < breakX; x += 16) {
        const baseWY = mainY(x);
        const curlY = Math.sin(crashAmt * Math.PI) * 28 * (0.5 + 0.5 * Math.sin(x * 0.009 + t));
        ctx.beginPath();
        ctx.moveTo(x, baseWY);
        ctx.bezierCurveTo(x + 6, baseWY - 12, x + 14, baseWY + curlY - 14, x + 16, baseWY + curlY);
        ctx.strokeStyle = `rgba(255,255,255,${0.28 * crashAmt})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    // ── SPRAY PARTICLES ──
    const sprayStr = Math.max(crashAmt, foamAmt > 0 && foamFadeAmt < 0.4 ? foamAmt * 0.4 : 0);
    if (sprayStr > 0.08) {
      for (let i = 0; i < 80; i++) {
        const s1 = Math.sin(i * 127.31) * 0.5 + 0.5;
        const s2 = Math.cos(i * 93.71) * 0.5 + 0.5;
        const pPhase = ((t * 1.3 + i * 0.19) % 2.2) / 2.2;
        if (pPhase > 0.85) continue;
        const pNorm = pPhase / 0.85;
        const px = s1 * W;
        const py = mainY(px) - pNorm * (80 + s2 * 70) + pNorm * pNorm * 90;
        const sz = Math.max(0.5, (1 - pNorm) * (2 + s2 * 3));
        const pa = (1 - pNorm) * 0.55 * sprayStr;
        if (pa < 0.01) continue;
        ctx.beginPath();
        ctx.arc(px, py, sz, 0, Math.PI * 2);
        ctx.fillStyle = s1 > 0.38
          ? `rgba(182,255,0,${pa})`
          : `rgba(255,255,255,${pa * 1.4})`;
        ctx.fill();
      }
    }

    // ── FOAM SWASH ──
    if (foamAmt > 0.04) {
      const foamAlpha = foamAmt * (1 - foamFadeAmt) * 0.58;
      const swashY = H * (0.85 - foamAmt * 0.07);
      for (let line = 0; line < 8; line++) {
        const ly = swashY + line * 14;
        if (ly > H) continue;
        const la = foamAlpha * (1 - line / 8) * 0.95;
        if (la < 0.01) continue;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 4) {
          const y = ly
            + Math.sin(x * 0.013 + t * 2.6 + line * 0.9) * 5
            + Math.sin(x * 0.031 + t * 4.1 + line) * 3;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(182,255,0,${la})`;
        ctx.lineWidth = 1.5 - line * 0.1;
        ctx.stroke();
      }
      const fgr = ctx.createLinearGradient(0, swashY, 0, H);
      fgr.addColorStop(0, `rgba(182,255,0,${foamAlpha * 0.6})`);
      fgr.addColorStop(0.4, `rgba(0,200,165,${foamAlpha * 0.30})`);
      fgr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fgr;
      ctx.fillRect(0, swashY, W, H - swashY);
    }

    animFrame.current = requestAnimationFrame(draw);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animFrame.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animFrame.current);
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   COUNT-UP STAT — Animated number that counts from 0
   Triggers when the Reveal.js fragment becomes visible.
   ───────────────────────────────────────────── */
function CountUpStat({
  endValue, prefix = '', suffix = '', label, duration = 1800, reverse = false,
}: {
  endValue: number; prefix?: string; suffix?: string;
  label: string; duration?: number; reverse?: boolean;
}) {
  const [display, setDisplay] = useState(`${prefix}0${suffix}`);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Watch for Reveal.js adding the "visible" class to the fragment ancestor
    const observer = new MutationObserver(() => {
      const fragment = el.closest('.fragment');
      if (fragment?.classList.contains('visible') && !hasAnimated.current) {
        hasAnimated.current = true;
        animate();
      }
    });

    // Observe the closest fragment ancestor
    const fragment = el.closest('.fragment');
    if (fragment) {
      observer.observe(fragment, { attributes: true, attributeFilter: ['class'] });
    }

    return () => observer.disconnect();
  }, []);

  const animate = () => {
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic for a satisfying deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * endValue;

      // Format: keep 1 decimal for values with decimals
      const hasDecimal = endValue % 1 !== 0;
      const formatted = hasDecimal ? current.toFixed(1) : Math.round(current).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);

      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <div className="stat-container fragment fade-right" ref={containerRef}>
      <div className="stat-glow-bg"></div>
      <div className="data-ring"></div>
      <div className="data-ring-accent" style={reverse ? { animationDirection: 'reverse', animationDuration: '5s' } : undefined}></div>
      <div className="stat-value" style={{ position: 'relative', zIndex: 2 }}>{display}</div>
      <div className="stat-label" style={{ position: 'relative', zIndex: 2 }}>{label}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
   ───────────────────────────────────────────── */
export default function App() {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let deck: any = null;

    if (revealRef.current) {
      deck = new Reveal(revealRef.current, {
        hash: true,
        transition: 'fade',
        transitionSpeed: 'slow',
        controls: true,
        progress: true,
        center: true,
        touch: true,
        keyboard: true,
        fragments: true,
        width: 1440,
        height: 900,
        margin: 0.02,
        minScale: 0.2,
        maxScale: 2.0,
        backgroundTransition: 'fade',
        slideNumber: 'c/t',
      });
      deck.initialize();
    }

    return () => {
      if (deck && deck.destroy) {
        deck.destroy();
      }
    };
  }, []);

  return (
    <>
      {/* Subtle wave shimmer — persistent across all slides */}
      <WaveCanvas />
      {/* Holographic particle field — persistent data points */}
      <ParticleField />

      <div className="reveal" ref={revealRef}>
        <div className="terminal-header">// SYSTEM_v2.026_ACTIVE</div>

        <div className="slides">
          {/* ═══ SLIDE 1: TITLE ═══ */}
          <section data-background-color="#00040F">
            <video
              className="slide-video-bg"
              autoPlay loop muted playsInline data-autoplay
              src="/wave-bg.mp4"
            />
            <div className="slide-video-overlay"></div>
            <div className="watermark-text">OWN THE WAVE</div>
            <div className="slide-content title-slide">
              <span className="slide-system-label">// HOLOGRAM_GTM_INIT</span>
              <h1 className="hero-title glitch-text" data-text="State of the Business">
                State of the Business<br />& 2026 Goals
              </h1>
              <div className="accent-bar" style={{ margin: '2rem auto' }}></div>
              <p className="subtitle-meta">
                Where we've been, where we're going, and why now is the moment.
              </p>
            </div>
          </section>

          {/* ═══ SLIDE 2: ICEBREAKER ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// INIT_SEQUENCE</span>
              <h2 className="section-heading">Before We Get Into It...</h2>
              <p className="market-quote">Three questions. Keep it tight.</p>
              <div className="grid-container">
                <div className="data-card fragment fade-up stagger-1">
                  <div className="stat-value" style={{ color: '#B6FF00' }}>1</div>
                  <h3>Introduce yourself.</h3>
                  <p className="card-subtitle">Name, role, how long you've been at Hologram.</p>
                </div>
                <div className="data-card fragment fade-up stagger-2">
                  <div className="stat-value" style={{ color: '#B6FF00' }}>2</div>
                  <h3>Last vacation</h3>
                  <p className="card-subtitle">Where, and what was the highlight? Doesn't have to be exotic. Just memorable.</p>
                </div>
                <div className="data-card fragment fade-up stagger-3">
                  <div className="stat-value" style={{ color: '#B6FF00' }}>3</div>
                  <h3>Your goal</h3>
                  <p className="card-subtitle">What do you hope to get out of this week? One thing. Be specific.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ═══ SLIDE 3: 2025 SCORECARD ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// 2025_PERFORMANCE_METRICS</span>
              <h2 className="section-heading">2025: The Scoreboard</h2>
              <p className="market-quote">We grew where it was easy. We missed where it was hard.</p>

              <table className="scorecard-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Actual</th>
                    <th>Target</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="row-success fragment fade-up">
                    <td>Total iPARR Sold</td>
                    <td>$10.3M</td>
                    <td>$8.5M</td>
                    <td>✓ 121%</td>
                  </tr>
                  <tr className="row-success fragment fade-up">
                    <td>Pipeline Generated</td>
                    <td>$44.2M</td>
                    <td>$36.4M</td>
                    <td>✓ 128%</td>
                  </tr>
                  <tr className="row-success fragment fade-up">
                    <td>Commit PARR</td>
                    <td>$6.0M</td>
                    <td>$5.96M</td>
                    <td>✓ 100%</td>
                  </tr>
                  <tr className="row-danger fragment fade-up">
                    <td>New Customer PARR</td>
                    <td>$3.6M</td>
                    <td>$5.1M</td>
                    <td>✗ 70%</td>
                  </tr>
                  <tr className="row-danger fragment fade-up">
                    <td>New % of Bookings</td>
                    <td>35%</td>
                    <td>60%</td>
                    <td>✗ 58% of goal</td>
                  </tr>
                </tbody>
              </table>
              <p className="transition-line fragment fade-up">Let's talk about what we got right.</p>
            </div>
          </section>

          {/* ═══ SLIDE 4: 2025 WINS ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// POSITIVE_OUTCOMES_DETECTED</span>
              <h2 className="section-heading">What We Got Right</h2>
              <p className="market-quote">Pipeline, bookings, and our best customers got bigger.</p>

              <div className="grid-container">
                <div className="data-card fragment zoom-in stagger-1">
                  <div className="stat-value mega-stat">$44.2M</div>
                  <h3>Pipeline Machine</h3>
                  <span className="status-badge" style={{ color: '#00C8B4', borderColor: '#00C8B4' }}>Generated vs $36.4M target</span>
                  <p className="card-subtitle" style={{ marginTop: '1rem' }}>We know how to fill the top of the funnel. 128% of goal.</p>
                </div>
                <div className="data-card fragment zoom-in stagger-2">
                  <div className="stat-value mega-stat">121%</div>
                  <h3>Bookings Attainment</h3>
                  <span className="status-badge" style={{ color: '#00C8B4', borderColor: '#00C8B4' }}>Total iPARR vs target</span>
                  <p className="card-subtitle" style={{ marginTop: '1rem' }}>When we focused, we closed. $10.3M vs $8.5M target.</p>
                </div>
                <div className="data-card fragment zoom-in stagger-3">
                  <div className="stat-value mega-stat">3</div>
                  <h3>Expansion Wins</h3>
                  <span className="status-badge" style={{ color: '#00C8B4', borderColor: '#00C8B4' }}>Metropolis · Verkada · WiseEye</span>
                  <p className="card-subtitle" style={{ marginTop: '1rem' }}>Our best accounts — all AI-driven device companies — chose to grow with us.</p>
                </div>
              </div>
              <p className="transition-line fragment fade-up" style={{ fontSize: '2rem' }}>Which makes the misses harder to look at — because we can't blame the market.</p>
            </div>
          </section>

          {/* ═══ SLIDE 5: 2025 MISSES ═══ */}
          <section data-background-color="#050005" className="slide--danger">
            <div className="slide-content">
              <span className="slide-system-label" style={{ color: '#FF4444' }}>// SYSTEM_FAILURES_IDENTIFIED</span>
              <h2 className="section-heading">Where We Fell Short</h2>
              <p className="market-quote">Three things broke. We know exactly what they are.</p>

              <table className="scorecard-table" style={{ fontSize: '1.2rem' }}>
                <thead className="fragment fade-up">
                  <tr>
                    <th>Miss</th>
                    <th style={{ color: '#FF4444' }}>What It Cost Us</th>
                    <th style={{ color: '#B6FF00' }}>What We're Fixing</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="fragment fade-up">
                    <td><strong>New customer acquisition</strong></td>
                    <td>35% of bookings vs 60% target. $1.5M left on the table.</td>
                    <td>Time, focus, and tools to execute outbound at scale</td>
                  </tr>
                  <tr className="fragment fade-up">
                    <td><strong>PARR realization on new deals</strong></td>
                    <td>New biz commit attainment: 61%. Non-commit: 33%. Deals didn't deliver what we promised.</td>
                    <td>Tighter forecasting will de-risk realization</td>
                  </tr>
                  <tr className="fragment fade-up">
                    <td><strong>Admin and renewal work consumed capacity</strong></td>
                    <td>Time that should've been hunting was spent on manual work</td>
                    <td>Automation and tooling that makes this take minutes, not hours</td>
                  </tr>
                </tbody>
              </table>
              <p className="transition-line fragment fade-up" style={{ fontSize: '2rem' }}>In fact — this week is built around exactly these three problems.</p>
            </div>
          </section>

          {/* ═══ SLIDE 6: THE SETUP ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content fix-slide-content">
              <span className="slide-system-label">// PATCH_DEPLOYMENT_PLAN</span>
              <h2 className="section-heading">This Week Is the Fix</h2>
              <p className="market-quote">Every session this week targets a specific 2025 failure.</p>

              <div className="fix-diagram-container">
                {/* 1. New Customer Acquisition Missed */}
                <div className="fix-row fragment custom-fragment-step">
                  <div className="fix-problem">
                    <div className="fix-icon-wrapper danger-bg"><AlertTriangle size={24} color="#000" /></div>
                    <div className="fix-text-content">
                      <h4 className="fix-title danger-text">SYSTEM FAILURE 01</h4>
                      <p className="fix-desc">New customer acquisition missed</p>
                    </div>
                  </div>

                  <div className="fix-connector">
                    <div className="fix-line"></div>
                    <div className="fix-arrow">►</div>
                  </div>

                  <div className="fix-solution glass-panel highlight-border">
                    <div className="fix-icon-wrapper success-bg">01</div>
                    <div className="fix-text-content">
                      <h4 className="fix-title success-text">DEPLOYING PATCH</h4>
                      <p className="fix-desc">The Hunting Lab — Tuesday 10:45AM</p>
                    </div>
                  </div>
                </div>

                {/* 2. Realization and forecasting gaps */}
                <div className="fix-row fragment custom-fragment-step">
                  <div className="fix-problem">
                    <div className="fix-icon-wrapper danger-bg"><AlertTriangle size={24} color="#000" /></div>
                    <div className="fix-text-content">
                      <h4 className="fix-title danger-text">SYSTEM FAILURE 02</h4>
                      <p className="fix-desc">Realization and forecasting gaps</p>
                    </div>
                  </div>

                  <div className="fix-connector">
                    <div className="fix-line"></div>
                    <div className="fix-arrow">►</div>
                  </div>

                  <div className="fix-solution glass-panel highlight-border">
                    <div className="fix-icon-wrapper success-bg">02</div>
                    <div className="fix-text-content">
                      <h4 className="fix-title success-text">DEPLOYING PATCH</h4>
                      <p className="fix-desc">Deal Structure Clinic + Big Deal Review — Wednesday</p>
                    </div>
                  </div>
                </div>

                {/* 3. Admin time drain */}
                <div className="fix-row fragment custom-fragment-step">
                  <div className="fix-problem">
                    <div className="fix-icon-wrapper danger-bg"><AlertTriangle size={24} color="#000" /></div>
                    <div className="fix-text-content">
                      <h4 className="fix-title danger-text">SYSTEM FAILURE 03</h4>
                      <p className="fix-desc">Admin time drain</p>
                    </div>
                  </div>

                  <div className="fix-connector">
                    <div className="fix-line"></div>
                    <div className="fix-arrow">►</div>
                  </div>

                  <div className="fix-solution glass-panel highlight-border">
                    <div className="fix-icon-wrapper success-bg">03</div>
                    <div className="fix-text-content">
                      <h4 className="fix-title success-text">DEPLOYING PATCH</h4>
                      <p className="fix-desc" style={{ fontSize: '16px' }}>Automate Your Sales Cycle + AM Efficiency — Wednesday</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="transition-line fragment fade-up" style={{ fontSize: '2rem' }}>And the timing matters — because the market isn't waiting.</p>
            </div>
          </section>

          {/* ═══ SLIDE 7: MARKET MOMENT ═══ */}
          <section data-background-color="#00040F">
            <video
              className="slide-video-bg"
              autoPlay loop muted playsInline data-autoplay
              src="/wave-bg.mp4"
            />
            <div className="slide-video-overlay"></div>
            <div className="slide-content wave-slide-content" style={{ position: 'relative', zIndex: 2 }}>
              <span className="slide-system-label">// 01. IOT MARKET IS HUGE, GROWING FAST, INCREASINGLY DRIVEN BY AI</span>

              <h2 className="section-heading wave-heading">
                The market for IoT connectivity, supercharged by AI, <span>is booming.</span>
              </h2>
              <p className="market-quote wave-subtitle">Accelerating demand for IoT connectivity driven by technologies like computer vision, robotics & AI automation permeating all industries</p>

              <div className="grid-container wave-grid">

                {/* Column 1 */}
                <div className="bubble-column fragment fade-up stagger-1">
                  <h3 className="bubble-col-title">WORLDWIDE IOT<br />SPENDING SNAPSHOT</h3>
                  <div className="bubble small-bubble">
                    <span className="bubble-year">2024</span>
                    <span className="bubble-value">$521bn</span>
                  </div>
                  <div className="cagr-arrow">
                    <div className="cagr-line"></div>
                    <div className="cagr-text">CAGR: 16.4%</div>
                    <div className="cagr-head">↓</div>
                  </div>
                  <div className="bubble large-bubble">
                    <span className="bubble-year">2029</span>
                    <span className="bubble-value">$1,116bn</span>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="bubble-column fragment fade-up stagger-2">
                  <h3 className="bubble-col-title">WORLDWIDE IOT GENERATED<br />DATA FORECAST</h3>
                  <div className="bubble small-bubble">
                    <span className="bubble-year">2024</span>
                    <span className="bubble-value">70eb</span>
                  </div>
                  <div className="cagr-arrow">
                    <div className="cagr-line"></div>
                    <div className="cagr-text">CAGR: 23.6%</div>
                    <div className="cagr-head">↓</div>
                  </div>
                  <div className="bubble large-bubble">
                    <span className="bubble-year">2029</span>
                    <span className="bubble-value">201eb</span>
                  </div>
                  <div className="eb-note">1eb = 1,000,000tb</div>
                </div>

                {/* Column 3 - Highlighted */}
                <div className="bubble-column highlighted-col fragment fade-up stagger-3">
                  <h3 className="bubble-col-title highlight-text">WORLDWIDE AI IOT<br />APPLICATIONS FORECAST</h3>
                  <div className="bubble small-bubble">
                    <span className="bubble-year">2024</span>
                    <span className="bubble-value">$23bn</span>
                  </div>
                  <div className="cagr-arrow">
                    <div className="cagr-line"></div>
                    <div className="cagr-text">CAGR: 23.5%</div>
                    <div className="cagr-head">↓</div>
                  </div>
                  <div className="bubble large-bubble">
                    <span className="bubble-year">2029</span>
                    <span className="bubble-value">$66.7bn</span>
                  </div>
                </div>

              </div>
              <div className="wave-footer fragment fade-up">
                <p className="section-footnote">Source: TechNavio Global AI-Powered IoT Systems Market 2025–2029, The Business Research Company IoT Global Market Report 2024–2032 and IDC Global Data Generated Forecast.</p>
                <p className="confidential-note">HIGHLY CONFIDENTIAL</p>
              </div>

              <p className="transition-line fragment fade-up" style={{ fontSize: '2rem' }}>Here's what we need to accomplish.</p>
            </div>
          </section>

          {/* ═══ SLIDE 8: 2026 GOALS ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content" style={{ alignItems: 'center', textAlign: 'center' }}>
              <span className="slide-system-label">// 2026_TARGET_PARAMETERS</span>
              <h2 className="section-heading" style={{ textAlign: 'center' }}>2026: The Numbers</h2>
              <p className="market-quote" style={{ textAlign: 'center' }}>$13.5M in bookings. 60% from new customers. 1,008 opportunities. 55% margin.</p>

              <div className="grid-container" style={{ gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                <div className="data-card fragment zoom-in" style={{ padding: '3rem' }}>
                  <div className="stat-value" style={{ fontSize: '5rem', lineHeight: '1' }}>$13.5M</div>
                  <p className="card-subtitle" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>Total Bookings Target</p>
                </div>
                <div className="data-card fragment zoom-in" style={{ padding: '3rem', position: 'relative' }}>
                  <div className="stat-value" style={{ fontSize: '5rem', lineHeight: '1' }}>$8.1M</div>
                  <p className="card-subtitle" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>New Business (60% of total)</p>
                  <div className="annotation-badge">vs $3.6M in 2025 — 2.25x</div>
                </div>
                <div className="data-card fragment zoom-in" style={{ padding: '3rem' }}>
                  <div className="stat-value" style={{ fontSize: '5rem', lineHeight: '1' }}>$61.3M</div>
                  <p className="card-subtitle" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>Pipeline to Generate</p>
                </div>
                <div className="data-card fragment zoom-in" style={{ padding: '3rem' }}>
                  <div className="stat-value" style={{ fontSize: '5rem', lineHeight: '1' }}>55% GM</div>
                  <p className="card-subtitle" style={{ fontSize: '1.2rem', marginTop: '1rem' }}>Gross Margin on New Deals (up from 50% in 2025)</p>
                </div>
              </div>
              <p className="transition-line fragment fade-up" style={{ fontSize: '2rem' }}>Here's how we spend the next three days getting there.</p>
            </div>
          </section>

          {/* ═══ SLIDE 9: AGENDA PREVIEW ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// OPERATION_SCHEDULE</span>
              <h2 className="section-heading">Three Days to Own the Wave</h2>
              <p className="market-quote">This isn't a conference. Every session has an output. You will be called on.</p>

              <div className="grid-container agenda-grid" style={{ alignItems: 'stretch' }}>
                <div className="data-card fragment fade-up stagger-1">
                  <h3 style={{ color: '#00C8B4' }}>Tuesday<br /><span style={{ fontSize: '1.2rem', color: '#fff' }}>Market Position & Hunting</span></h3>
                  <ul className="agenda-list">
                    <li>State of the Business & 2026 Goals <strong>← You are here</strong></li>
                    <li>Product: Get Excited for 2026</li>
                    <li style={{ color: '#B6FF00' }}><strong>The Hunting Lab</strong><br /><em>Output: 50+ qualified prospects queued per person</em></li>
                    <li>TOE Product Deep Dive</li>
                    <li>Competitive Positioning + Objection Handling</li>
                  </ul>
                </div>
                <div className="data-card fragment fade-up stagger-2">
                  <h3 style={{ color: '#00C8B4' }}>Wednesday<br /><span style={{ fontSize: '1.2rem', color: '#fff' }}>Expansion & Deal Mastery</span></h3>
                  <ul className="agenda-list">
                    <li>How to Make $500K at Hologram</li>
                    <li>Mining Gold in Existing Accounts</li>
                    <li>Automate Your Sales Cycle</li>
                    <li>Account Management Efficiency</li>
                    <li style={{ color: '#B6FF00' }}><strong>Deal Structure Clinic</strong><br /><em>Output: Fixed close plan for top deals</em></li>
                    <li>Q1 Big Deal Review</li>
                  </ul>
                </div>
                <div className="data-card fragment fade-up stagger-3">
                  <h3 style={{ color: '#00C8B4' }}>Thursday<br /><span style={{ fontSize: '1.2rem', color: '#fff' }}>Commitment & Launch</span></h3>
                  <ul className="agenda-list">
                    <li>2026 Targets Review</li>
                    <li style={{ color: '#B6FF00' }}><strong>30/60/90 Day Execution Plans</strong><br /><em>Output: Accountability doc for 1:1s</em></li>
                    <li>Closing: LFG</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ═══ SLIDE 10: LFG ═══ */}
          <section data-background-color="#00040F">
            <video
              className="slide-video-bg"
              autoPlay loop muted playsInline data-autoplay
              src="/wave-bg.mp4"
            />
            <div className="slide-video-overlay"></div>
            <div className="slide-content lfg-slide">
              <div className="lfg-container">
                <div className="lfg-shockwave"></div>
                <div className="industrial-border lfg-box">
                  <div className="lfg-text">LFG.</div>
                  <div className="accent-bar" style={{ margin: '2rem auto' }}></div>
                  <p className="type-animate lfg-subtitle">
                    // WAVE_INITIATED
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
