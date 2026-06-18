import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, MapPin, ExternalLink,
  Menu, X, Cpu, Code, Layers,
  GraduationCap, Send, Download
} from 'lucide-react';

const LinkedinSVG = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GithubSVG = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

// ── WELCOME SPLASH ────────────────────────────────────────────────────────────
function WelcomeSplash({ onDone }) {
  const [phase, setPhase] = useState('idle');
  const canvasRef = useRef(null);

  // Sped-up timings (~3s total, ~45% faster):
  // 0ms    → idle
  // 220ms  → welcome (eyebrow fades in)
  // 660ms  → avatar (H circle appears)
  // 1200ms → glow (ambient glow expands — NO large rings)
  // 1900ms → loading (bar + text appear)
  // 2500ms → fade (everything fades out)
  // 3100ms → done
  useEffect(() => {
    const t1 = setTimeout(() => setPhase('welcome'), 220);
    const t2 = setTimeout(() => setPhase('avatar'), 660);
    const t3 = setTimeout(() => setPhase('glow'), 1200);
    const t4 = setTimeout(() => setPhase('loading'), 1900);
    const t5 = setTimeout(() => setPhase('fade'), 2500);
    const t6 = setTimeout(() => onDone(), 3100);
    return () => [t1, t2, t3, t4, t5, t6].forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext('2d');
    cv.width = window.innerWidth; cv.height = window.innerHeight;
    let animId;

    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.3,
      a: Math.random() * 0.32 + 0.04,
      c: ['34,211,238', '99,102,241', '168,85,247', '129,140,248'][Math.floor(Math.random() * 4)],
    }));

    const stars = Array.from({ length: 7 }, () => ({
      x: 0, y: 0, len: Math.random() * 130 + 60,
      speed: Math.random() * 9 + 4, opacity: 0, active: false,
      reset() {
        this.x = Math.random() * cv.width;
        this.y = Math.random() * cv.height * 0.4;
        this.opacity = 1; this.active = true;
      }
    }));
    stars.forEach((s, i) => setTimeout(() => s.reset(), i * 300));

    function draw() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > cv.width) p.vx *= -1;
        if (p.y < 0 || p.y > cv.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${p.a})`; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 85) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${0.13 * (1 - d / 85)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      stars.forEach(s => {
        if (!s.active) return;
        s.x += s.speed; s.y += s.speed * 0.4; s.opacity -= 0.016;
        if (s.opacity <= 0) { s.active = false; setTimeout(() => s.reset(), Math.random() * 1000 + 200); return; }
        const grad = ctx.createLinearGradient(s.x - s.len, s.y - s.len * 0.4, s.x, s.y);
        grad.addColorStop(0, `rgba(34,211,238,0)`);
        grad.addColorStop(1, `rgba(34,211,238,${s.opacity})`);
        ctx.beginPath(); ctx.strokeStyle = grad; ctx.lineWidth = 1.5;
        ctx.moveTo(s.x - s.len, s.y - s.len * 0.4); ctx.lineTo(s.x, s.y); ctx.stroke();
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.opacity})`; ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  const isGlowing = phase === 'glow' || phase === 'loading' || phase === 'fade';
  const isLoading = phase === 'loading' || phase === 'fade';
  const isFading  = phase === 'fade';

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: '#080B16',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      opacity: isFading ? 0 : 1,
      transition: 'opacity 0.55s cubic-bezier(0.4,0,0.2,1)',
      pointerEvents: isFading ? 'none' : 'all',
      overflow: 'hidden',
    }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Scanlines */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
        background: 'repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(34,211,238,0.012) 3px,rgba(34,211,238,0.012) 4px)',
      }} />

      {/* Ambient center glow only — NO large concentric rings */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: isGlowing ? 500 : 0,
        height: isGlowing ? 500 : 0,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.09) 0%, rgba(99,102,241,0.05) 40%, transparent 70%)',
        transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      {/* Content */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Eyebrow */}
        <div style={{
          fontSize: 'clamp(9px, 1.6vw, 12px)',
          letterSpacing: '0.4em',
          color: '#22d3ee',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          fontWeight: 700,
          opacity: phase === 'idle' ? 0 : 1,
          transform: phase === 'idle' ? 'translateY(14px)' : 'translateY(0)',
          transition: 'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          display: 'flex', alignItems: 'center', gap: 14,
          justifyContent: 'center',
        }}>
          <span style={{
            display: 'inline-block', width: 32, height: 1,
            background: 'linear-gradient(90deg, transparent, #22d3ee)',
          }} />
          Welcome to my Portfolio
          <span style={{
            display: 'inline-block', width: 32, height: 1,
            background: 'linear-gradient(90deg, #22d3ee, transparent)',
          }} />
        </div>

        {/* H Avatar Circle — only these inner rings remain */}
        <div style={{
          position: 'relative',
          marginBottom: '2rem',
          opacity: phase === 'idle' || phase === 'welcome' ? 0 : 1,
          transform: phase === 'idle' || phase === 'welcome' ? 'scale(0.5) translateY(20px)' : 'scale(1) translateY(0)',
          transition: 'opacity 0.55s cubic-bezier(0.34,1.56,0.64,1), transform 0.55s cubic-bezier(0.34,1.56,0.64,1)',
        }}>
          {/* Inner pulse ring 1 — kept */}
          <div style={{
            position: 'absolute', inset: -10, borderRadius: '50%',
            border: '1px solid rgba(34,211,238,0.3)',
            animation: 'splash-av-breathe 2.4s ease-in-out infinite',
            pointerEvents: 'none',
          }} />
          {/* Inner pulse ring 2 — kept */}
          <div style={{
            position: 'absolute', inset: -20, borderRadius: '50%',
            border: '1px solid rgba(34,211,238,0.12)',
            animation: 'splash-av-breathe 2.4s ease-in-out infinite 0.5s',
            pointerEvents: 'none',
          }} />
          {/* Inner pulse ring 3 — kept */}
          <div style={{
            position: 'absolute', inset: -32, borderRadius: '50%',
            border: '1px solid rgba(34,211,238,0.06)',
            animation: 'splash-av-breathe 2.4s ease-in-out infinite 0.9s',
            pointerEvents: 'none',
          }} />
          {/* The H circle */}
          <div style={{
            width: 88,
            height: 88,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #0e7490 0%, #22d3ee 50%, #818cf8 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 38,
            fontWeight: 900,
            color: '#fff',
            border: '2.5px solid rgba(255,255,255,0.25)',
            boxShadow: '0 0 32px rgba(34,211,238,0.9), 0 0 64px rgba(34,211,238,0.4), 0 0 120px rgba(99,102,241,0.2)',
            animation: 'splash-av-pulse 2.4s ease-in-out infinite',
            letterSpacing: '-2px',
            fontFamily: "'Inter', sans-serif",
          }}>
            H
          </div>
        </div>

        {/* Name */}
        <div style={{
          fontSize: 'clamp(11px, 1.8vw, 14px)',
          letterSpacing: '0.35em',
          fontWeight: 800,
          textTransform: 'uppercase',
          marginBottom: '2.2rem',
          opacity: phase === 'idle' || phase === 'welcome' ? 0 : 1,
          transform: phase === 'idle' || phase === 'welcome' ? 'translateY(10px)' : 'translateY(0)',
          transition: 'opacity 0.55s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.55s cubic-bezier(0.16,1,0.3,1) 0.1s',
          background: 'linear-gradient(135deg, #fff 0%, #22d3ee 50%, #818cf8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Hari Latha
        </div>

        {/* Loading bar + label */}
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
          opacity: isLoading ? 1 : 0,
          transform: isLoading ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.4s cubic-bezier(0.16,1,0.3,1), transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}>
          <div style={{
            width: 'clamp(160px, 28vw, 260px)',
            height: 2,
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 999,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #22d3ee, #818cf8, #c084fc)',
              borderRadius: 999,
              boxShadow: '0 0 10px rgba(34,211,238,0.7)',
              animation: isLoading ? 'splash-bar 0.65s cubic-bezier(0.4,0,0.2,1) forwards' : 'none',
            }} />
          </div>

          <div style={{
            fontSize: 'clamp(8px, 1.2vw, 10px)',
            letterSpacing: '0.28em',
            color: 'rgba(34,211,238,0.55)',
            textTransform: 'uppercase',
            fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            Loading Portfolio
            <span style={{ animation: 'splash-ellipsis 1.2s steps(4, end) infinite' }}>...</span>
          </div>

          <div style={{ display: 'flex', gap: 7, justifyContent: 'center', marginTop: 2 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: 4, height: 4, borderRadius: '50%',
                background: i === 0 ? '#22d3ee' : i === 1 ? '#818cf8' : '#c084fc',
                animation: `splash-dot 1s ease-in-out infinite`,
                animationDelay: `${i * 0.22}s`,
                boxShadow: `0 0 7px ${i === 0 ? '#22d3ee' : i === 1 ? '#818cf8' : '#c084fc'}`,
              }} />
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes splash-bar {
          from { width: 0% }
          to   { width: 100% }
        }
        @keyframes splash-dot {
          0%,100% { transform: translateY(0);   opacity: 0.45; }
          50%      { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes splash-ellipsis {
          0%  { content: ''; }
          25% { content: '.'; }
          50% { content: '..'; }
          75% { content: '...'; }
        }
        @keyframes splash-av-pulse {
          0%,100% { box-shadow: 0 0 32px rgba(34,211,238,0.9), 0 0 64px rgba(34,211,238,0.4), 0 0 120px rgba(99,102,241,0.2); }
          50%      { box-shadow: 0 0 44px rgba(34,211,238,1),   0 0 88px rgba(34,211,238,0.6), 0 0 160px rgba(99,102,241,0.3); }
        }
        @keyframes splash-av-breathe {
          0%,100% { transform: scale(1);    opacity: 0.45; }
          50%      { transform: scale(1.14); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ── EXPERIENCE STORY ─────────────────────────────────────────────────────────
function ExperienceStory() {
  const rootRef = useRef(null);
  const pcRef = useRef(null);
  const scanRef = useRef(null);
  const trailRef = useRef(null);
  const confRef = useRef(null);
  const warpRef = useRef(null);
  const stageRef = useRef(null);
  const navRef = useRef(null);
  const entryRef = useRef(null);
  const avatarRef = useRef(null);
  const stepLblRef = useRef(null);
  const btnPRef = useRef(null);
  const btnNRef = useRef(null);
  const apRingRef = useRef(null);
  const apBtnRef = useRef(null);
  const apWrapRef = useRef(null);
  const sTitleRef = useRef(null);
  const sDescRef = useRef(null);
  const tagsRowRef = useRef(null);
  const stepCounterRef = useRef(null);
  const scNumRef = useRef(null);
  const rHeaderRef = useRef(null);
  const glowEndRef = useRef(null);
  const finalCtaRef = useRef(null);
  const progPathRef = useRef(null);
  const progHlRef = useRef(null);

  const stateRef = useRef({
    current: 0, animating: false, twTitle: null, twDesc: null,
    autoPlaying: false, apProgress: 0, apRaf: null, trailPts: [], trailAnimId: null,
  });

  const steps = [
    { title: 'Beginning the Journey', desc: 'Joined Digisailor as a Software Developer Intern. First step into real industry — learning team workflow, project structure, and professional development culture.', tags: ['Onboarding', 'Team', 'Workflow'], skills: 0 },
    { title: 'Frontend Dev', desc: 'Dived into React. Built reusable components, managed state with hooks, created fully responsive layouts. First real UI features shipped to production.', tags: ['React', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS'], skills: 5 },
    { title: 'Backend Dev', desc: 'Built REST APIs using Python Flask. Designed endpoints, connected MongoDB, integrated backend with frontend. Understood full request-response lifecycle.', tags: ['Flask', 'Python', 'MongoDB', 'Firebase', 'Supabase'], skills: 10 },
    { title: 'API & Deploy', desc: 'Tackled real production bugs. Integrated Twilio and OpenWeather APIs. Deployed complete full-stack MERN applications on Vercel and Render end-to-end.', tags: ['RESTful API', 'Twilio API', 'OpenWeather API', 'Vercel', 'Render'], skills: 15 },
    { title: '6 Months of Real Work', desc: 'Worked on real projects at Digisailor for 6 months. Built full-stack apps, shipped features, solved real problems. Grew into a confident developer — now looking for the right team.', tags: ['6 Months', 'Full-Stack', 'MERN', 'Growth'], skills: 20 },
  ];

  const iconPos = [{ l: '50%', t: '7%' }, { l: '28%', t: '27%' }, { l: '72%', t: '48%' }, { l: '28%', t: '70%' }, { l: '50%', t: '91%' }];
  const phaseTools = [
    [],
    ['React', 'Tailwind CSS', 'Bootstrap', 'HTML', 'CSS'],
    ['Python Flask', 'Node/Express', 'MongoDB', 'Firebase', 'Supabase'],
    ['RESTful API', 'Twilio API', 'OpenWeather API', 'Vercel', 'Render'],
    [],
  ];
  const fanConfigs = [
    { angles: [], r: 0 },
    { angles: [-110, -55, 0, 55, 110], r: 80 },
    { angles: [155, 190, 225, 260, 295], r: 80 },
    { angles: [-125, -65, -5, 55, 115], r: 80 },
    { angles: [], r: 0 },
  ];
  const stepHeaders = [
    'Digisailor · Dec 2025', 'Digisailor · Jan 2026',
    'Digisailor · Feb–Mar 2026', 'Digisailor · Apr–May 2026',
    'Digisailor · Dec 2025 – May 2026',
  ];
  const totalLen = 500;
  const AP_DURATION = 3200;

  useEffect(() => {
    const s = stateRef.current;

    const cv = pcRef.current;
    const cx2 = cv.getContext('2d');
    cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
    const pts = Array.from({ length: 50 }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      vx: (Math.random() - .5) * 0.18, vy: (Math.random() - .5) * 0.18,
      r: Math.random() * 1.4 + 0.2, a: Math.random() * 0.25 + 0.03,
      c: ['34,211,238', '99,102,241', '168,85,247', '129,140,248'][Math.floor(Math.random() * 4)]
    }));
    let ptAnimId;
    (function drawPts() {
      cx2.clearRect(0, 0, cv.width, cv.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > cv.width) p.vx *= -1;
        if (p.y < 0 || p.y > cv.height) p.vy *= -1;
        cx2.beginPath(); cx2.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        cx2.fillStyle = `rgba(${p.c},${p.a})`; cx2.fill();
      });
      ptAnimId = requestAnimationFrame(drawPts);
    })();

    const scCv = scanRef.current; const scCtx = scCv.getContext('2d');
    scCv.width = scCv.offsetWidth; scCv.height = scCv.offsetHeight;
    let scanY = 0; let scAnimId;
    (function drawScan() {
      scCtx.clearRect(0, 0, scCv.width, scCv.height);
      const grad = scCtx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      grad.addColorStop(0, 'rgba(34,211,238,0)');
      grad.addColorStop(0.5, 'rgba(34,211,238,0.035)');
      grad.addColorStop(1, 'rgba(34,211,238,0)');
      scCtx.fillStyle = grad; scCtx.fillRect(0, scanY - 40, scCv.width, 80);
      scanY = (scanY + 0.6) % scCv.height;
      scAnimId = requestAnimationFrame(drawScan);
    })();

    function fireWarp() {
      const w = warpRef.current;
      w.classList.remove('xp-warp-fire'); void w.offsetWidth; w.classList.add('xp-warp-fire');
    }

    function pctToXY(leftPct, topPct) {
      const c = document.getElementById('xp-sCenter');
      const r = c.getBoundingClientRect();
      const xr = rootRef.current.getBoundingClientRect();
      return {
        x: r.left - xr.left + r.width * (parseFloat(leftPct) / 100),
        y: r.top - xr.top + r.height * (parseFloat(topPct) / 100)
      };
    }

    function startTrail(fromIdx, toIdx) {
      const trailCv = trailRef.current; const trailCtx = trailCv.getContext('2d');
      cancelAnimationFrame(s.trailAnimId);
      trailCv.width = trailCv.offsetWidth; trailCv.height = trailCv.offsetHeight;
      s.trailPts = [];
      const from = pctToXY(iconPos[fromIdx].l, iconPos[fromIdx].t);
      const to = pctToXY(iconPos[toIdx].l, iconPos[toIdx].t);
      const startTime = performance.now(); const dur = 850;
      function frame(now) {
        const p = Math.min((now - startTime) / dur, 1);
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        const cx = from.x + (to.x - from.x) * ease;
        const cy = from.y + (to.y - from.y) * ease;
        s.trailPts.push({ x: cx, y: cy, life: 1 });
        while (s.trailPts.length > 35) s.trailPts.shift();
        trailCtx.clearRect(0, 0, trailCv.width, trailCv.height);
        s.trailPts.forEach((pt, i) => {
          const a = (i / s.trailPts.length) * pt.life * 0.8;
          const rr = 4 * (i / s.trailPts.length);
          trailCtx.beginPath(); trailCtx.arc(pt.x, pt.y, rr, 0, Math.PI * 2);
          trailCtx.fillStyle = `rgba(34,211,238,${a})`; trailCtx.fill();
          pt.life *= 0.97;
        });
        if (p < 1) s.trailAnimId = requestAnimationFrame(frame);
        else {
          let fade = 1;
          function fadeOut() {
            fade -= 0.1; trailCtx.clearRect(0, 0, trailCv.width, trailCv.height);
            s.trailPts.forEach((pt, i) => {
              const a = (i / s.trailPts.length) * pt.life * 0.8 * Math.max(0, fade);
              const rr = 4 * (i / s.trailPts.length);
              trailCtx.beginPath(); trailCtx.arc(pt.x, pt.y, rr, 0, Math.PI * 2);
              trailCtx.fillStyle = `rgba(34,211,238,${a})`; trailCtx.fill();
            });
            if (fade > 0) requestAnimationFrame(fadeOut);
            else trailCtx.clearRect(0, 0, trailCv.width, trailCv.height);
          }
          setTimeout(fadeOut, 150);
        }
      }
      s.trailAnimId = requestAnimationFrame(frame);
    }

    function launchConfetti() {
      const confCv = confRef.current; const confCtx = confCv.getContext('2d');
      confCv.width = confCv.offsetWidth; confCv.height = confCv.offsetHeight;
      const colors = ['#22d3ee', '#6366f1', '#e879f9', '#818cf8', '#c084fc', '#fff', '#38bdf8'];
      let confParts = Array.from({ length: 120 }, () => ({
        x: confCv.width / 2, y: confCv.height * 0.7,
        vx: (Math.random() - 0.5) * 16, vy: -(Math.random() * 14 + 5),
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360, rotV: (Math.random() - 0.5) * 10,
        life: 1, w: Math.random() * 7 + 3, h: Math.random() * 3 + 2
      }));
      function draw() {
        confCtx.clearRect(0, 0, confCv.width, confCv.height);
        confParts = confParts.filter(p => p.life > 0.01);
        confParts.forEach(p => {
          p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.rot += p.rotV; p.life -= 0.011;
          confCtx.save(); confCtx.globalAlpha = p.life;
          confCtx.translate(p.x, p.y); confCtx.rotate(p.rot * Math.PI / 180);
          confCtx.fillStyle = p.color; confCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); confCtx.restore();
        });
        if (confParts.length) requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    }

    function typewriteTitle(text, onDone) {
      const span = sTitleRef.current; span.innerHTML = '';
      const inner = document.createElement('span');
      inner.style.cssText = 'background:linear-gradient(135deg,#fff,#22d3ee);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;';
      span.appendChild(inner);
      const cursor = document.createElement('span'); cursor.className = 'xp-cursor'; span.appendChild(cursor);
      let i = 0;
      const iv = setInterval(() => {
        inner.textContent += text[i] || ''; i++;
        if (i >= text.length) { clearInterval(iv); cursor.remove(); if (onDone) onDone(); }
      }, 38);
      s.twTitle = iv;
    }

    function typewriteDesc(text) {
      const el = sDescRef.current; el.textContent = '';
      const cursor = document.createElement('span'); cursor.className = 'xp-cursor'; el.appendChild(cursor);
      let i = 0;
      const iv = setInterval(() => {
        el.insertBefore(document.createTextNode(text[i] || ''), cursor); i++;
        if (i >= text.length) { clearInterval(iv); cursor.remove(); }
      }, 16);
      s.twDesc = iv;
    }

    function rollCounter(from, to) {
      const el = scNumRef.current;
      const dur = 900, start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / dur, 1);
        const ease = p === 1 ? 1 : 1 - Math.pow(2, -10 * p) * Math.cos((p * 10 - 0.75) * (2 * Math.PI) / 3);
        el.textContent = Math.round(from + (to - from) * ease);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    function cascadeCards(idx) {
      for (let i = 0; i < 5; i++) {
        const c = document.getElementById('xp-gc' + i); if (!c) continue;
        c.classList.remove('xp-gc-lit', 'xp-gc-done', 'xp-gc-slide', 'xp-gc-future');
        void c.offsetWidth;
        if (i === idx) { c.classList.add('xp-gc-lit'); c.style.animationDelay = '0s'; c.classList.add('xp-gc-slide'); }
        else if (i < idx) c.classList.add('xp-gc-done');
        else c.classList.add('xp-gc-future');
      }
    }

    function updateProgress(idx) {
      const pct = idx / (steps.length - 1);
      const path = progPathRef.current; const hl = progHlRef.current;
      path.style.strokeDasharray = totalLen; path.style.strokeDashoffset = totalLen - (pct * totalLen);
      if (hl) { hl.style.strokeDasharray = totalLen; hl.style.strokeDashoffset = totalLen - (pct * totalLen); }
    }

    function updateIcons(idx) {
      for (let i = 0; i < 5; i++) {
        const w = document.getElementById('xp-pi' + i); if (!w) continue;
        w.classList.remove('xp-pi-active', 'xp-pi-done');
        if (i === idx) w.classList.add('xp-pi-active'); else if (i < idx) w.classList.add('xp-pi-done');
      }
    }

    function flashIcon(idx) {
      const wrap = document.getElementById('xp-pi' + idx);
      const av = avatarRef.current;
      if (wrap) wrap.classList.add('xp-pi-flash');
      if (av) av.classList.add('xp-av-flash');
      setTimeout(() => {
        if (wrap) wrap.classList.remove('xp-pi-flash');
        if (av) av.classList.remove('xp-av-flash');
      }, 450);
    }

    function buildChips() {
      phaseTools.forEach((tools, idx) => {
        const container = document.getElementById('xp-chips' + idx); if (!container) return;
        container.innerHTML = '';
        const fan = fanConfigs[idx];
        tools.forEach((label, i) => {
          const chip = document.createElement('div'); chip.className = 'xp-tool-chip'; chip.textContent = label;
          const angle = (fan.angles[i] || 0) * Math.PI / 180;
          chip.dataset.tx = Math.cos(angle) * fan.r; chip.dataset.ty = Math.sin(angle) * fan.r;
          chip.style.transitionDelay = (i * 0.08) + 's';
          container.appendChild(chip);
        });
      });
    }

    function animateChips(idx) {
      document.querySelectorAll('.xp-tool-chip').forEach(c => { c.style.transform = 'translate(-50%,-50%) scale(0)'; c.style.opacity = '0'; });
      const container = document.getElementById('xp-chips' + idx); if (!container) return;
      container.querySelectorAll('.xp-tool-chip').forEach((chip, i) => {
        setTimeout(() => {
          chip.style.transform = `translate(calc(-50% + ${chip.dataset.tx}px),calc(-50% + ${chip.dataset.ty}px)) scale(1)`;
          chip.style.opacity = '1';
        }, 80 + i * 90);
      });
    }

    function stopAutoPlay() {
      s.autoPlaying = false;
      apWrapRef.current.classList.remove('xp-ap-playing');
      apBtnRef.current.textContent = '▶';
      cancelAnimationFrame(s.apRaf);
      apRingRef.current.style.strokeDashoffset = 96;
    }

    function startAutoPlay() {
      s.autoPlaying = true; s.apProgress = 0;
      apWrapRef.current.classList.add('xp-ap-playing');
      apBtnRef.current.textContent = '⏸';
      const start = performance.now();
      function tick(now) {
        if (!s.autoPlaying) return;
        s.apProgress = Math.min((now - start) / AP_DURATION, 1);
        apRingRef.current.style.strokeDashoffset = 96 - (96 * s.apProgress);
        if (s.apProgress >= 1) { if (s.current < steps.length - 1) goTo(s.current + 1); else stopAutoPlay(); return; }
        s.apRaf = requestAnimationFrame(tick);
      }
      s.apRaf = requestAnimationFrame(tick);
    }

    function goTo(idx) {
      if (s.animating) return;
      s.animating = true;
      const from = s.current;
      s.current = Math.max(0, Math.min(steps.length - 1, idx));
      const st = steps[s.current];
      if (from !== s.current) fireWarp();
      if (from !== s.current) startTrail(from, s.current);
      const pos = iconPos[s.current];
      const aw = avatarRef.current;
      aw.style.left = pos.l; aw.style.top = pos.t;
      if (rHeaderRef.current) rHeaderRef.current.textContent = stepHeaders[s.current] || 'Digisailor · Dec 2025 – May 2026';
      updateProgress(s.current); updateIcons(s.current);
      cascadeCards(s.current); animateChips(s.current);
      if (s.twTitle) clearInterval(s.twTitle);
      if (s.twDesc) clearInterval(s.twDesc);
      typewriteTitle(st.title, () => { typewriteDesc(st.desc); });
      const tr = tagsRowRef.current; tr.innerHTML = '';
      st.tags.forEach((t, i) => {
        const sp = document.createElement('span'); sp.className = 'xp-tag'; sp.textContent = t;
        sp.style.animationDelay = (i * 0.06) + 's'; tr.appendChild(sp);
      });
      const sc = stepCounterRef.current; sc.innerHTML = '';
      steps.forEach((_, i) => {
        const d = document.createElement('div');
        d.className = 'xp-scdot' + (i < s.current ? ' xp-scdot-done' : i === s.current ? ' xp-scdot-now' : '');
        sc.appendChild(d);
      });
      rollCounter(steps[from].skills, st.skills);
      if (stepLblRef.current) stepLblRef.current.textContent = `0${s.current + 1} / 0${steps.length}`;
      if (btnPRef.current) btnPRef.current.disabled = s.current === 0;
      if (btnNRef.current) btnNRef.current.disabled = s.current === steps.length - 1;
      if (s.current === steps.length - 1) {
        glowEndRef.current.classList.add('xp-glow-show');
        setTimeout(() => { finalCtaRef.current.classList.add('xp-cta-show'); launchConfetti(); }, 750);
        stopAutoPlay();
      } else {
        glowEndRef.current.classList.remove('xp-glow-show');
        finalCtaRef.current.classList.remove('xp-cta-show');
      }
      if (s.autoPlaying) { cancelAnimationFrame(s.apRaf); apRingRef.current.style.strokeDashoffset = 96; setTimeout(startAutoPlay, 950); }
      setTimeout(() => { s.animating = false; }, 850);
    }

    document.getElementById('xp-startBtn').onclick = () => {
      fireWarp();
      entryRef.current.classList.add('xp-entry-gone');
      setTimeout(() => {
        stageRef.current.classList.add('xp-stage-active');
        navRef.current.style.display = 'flex';
        const trailCv = trailRef.current;
        trailCv.width = trailCv.offsetWidth; trailCv.height = trailCv.offsetHeight;
      }, 650);
      const path = progPathRef.current;
      path.style.strokeDasharray = totalLen; path.style.strokeDashoffset = totalLen;
      setTimeout(() => goTo(0), 750);
    };

    document.getElementById('xp-btnN').onclick = () => { stopAutoPlay(); flashIcon(Math.min(s.current + 1, steps.length - 1)); goTo(s.current + 1); };
    document.getElementById('xp-btnP').onclick = () => { stopAutoPlay(); flashIcon(Math.max(s.current - 1, 0)); goTo(s.current - 1); };
    apWrapRef.current.onclick = () => { s.autoPlaying ? stopAutoPlay() : startAutoPlay(); };

    const onKey = (e) => {
      if (!stageRef.current.classList.contains('xp-stage-active')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { stopAutoPlay(); flashIcon(Math.min(s.current + 1, steps.length - 1)); goTo(s.current + 1); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { stopAutoPlay(); flashIcon(Math.max(s.current - 1, 0)); goTo(s.current - 1); }
      if (e.key === ' ') { e.preventDefault(); stopAutoPlay(); flashIcon(Math.min(s.current + 1, steps.length - 1)); goTo(s.current + 1); }
    };
    document.addEventListener('keydown', onKey);

    let wt;
    const onWheel = (e) => {
      if (!stageRef.current.classList.contains('xp-stage-active')) return;
      e.preventDefault(); clearTimeout(wt);
      wt = setTimeout(() => { if (e.deltaY > 30) goTo(s.current + 1); else if (e.deltaY < -30) goTo(s.current - 1); }, 60);
    };
    rootRef.current.addEventListener('wheel', onWheel, { passive: false });

    let touchStartY = 0;
    const onTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const onTouchEnd = (e) => {
      if (!stageRef.current.classList.contains('xp-stage-active')) return;
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 40) {
        if (diff > 0) goTo(s.current + 1); else goTo(s.current - 1);
      }
    };
    rootRef.current.addEventListener('touchstart', onTouchStart, { passive: true });
    rootRef.current.addEventListener('touchend', onTouchEnd, { passive: true });

    buildChips();

    return () => {
      cancelAnimationFrame(ptAnimId);
      cancelAnimationFrame(scAnimId);
      cancelAnimationFrame(s.trailAnimId);
      cancelAnimationFrame(s.apRaf);
      if (s.twTitle) clearInterval(s.twTitle);
      if (s.twDesc) clearInterval(s.twDesc);
      document.removeEventListener('keydown', onKey);
      if (rootRef.current) {
        rootRef.current.removeEventListener('wheel', onWheel);
        rootRef.current.removeEventListener('touchstart', onTouchStart);
        rootRef.current.removeEventListener('touchend', onTouchEnd);
      }
    };
  }, []);

  const cardData = [
    { num: '01', title: 'Starting Career', body: 'Joined Digisailor. Learned industry workflow and team collaboration.' },
    { num: '02', title: 'Frontend Dev', body: 'Built React UIs. Responsive components. Improved user experience.' },
    { num: '03', title: 'Backend Dev', body: 'Created Flask APIs. Connected frontend and backend systems.' },
    { num: '04', title: 'Full Stack Apps', body: 'Built & deployed real MERN projects. Debugged and optimized.' },
    { num: '05', title: 'Available for Hire', body: 'Actively seeking Software Engineer and Full Stack Developer opportunities. Ready to contribute, learn, and grow in a dynamic team.' },
  ];

  return (
    <>
      <style>{`
        .xp-root{width:100%;background:#080B16;border-radius:16px;overflow:hidden;position:relative;font-family:'Inter',sans-serif;color:#fff;border:1px solid rgba(255,255,255,0.06);}
        .xp-root{height:auto;min-height:520px;}
        @media(min-width:640px){.xp-root{height:580px;}}
        @media(min-width:1024px){.xp-root{height:600px;}}
        .xp-root canvas{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;}
        #xp-pc{z-index:0;}#xp-scanline{z-index:1;}#xp-trail{z-index:2;}#xp-confetti{z-index:60;}
        .xp-warp{position:absolute;inset:0;z-index:55;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(34,211,238,0.4) 0%,rgba(99,102,241,0.2) 40%,transparent 70%);}
        .xp-warp-fire{animation:xp-warp-anim 0.5s ease-out forwards;}
        @keyframes xp-warp-anim{0%{opacity:0;transform:scale(0.92);}20%{opacity:1;transform:scale(1.03);}100%{opacity:0;transform:scale(1);}}
        .xp-entry{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#080B16;transition:opacity 1s ease,transform 1s ease;padding:1rem;}
        .xp-entry-gone{opacity:0;transform:scale(1.06) translateY(-8px);pointer-events:none;}
        .xp-entry-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(34,211,238,0.02) 3px,rgba(34,211,238,0.02) 4px);pointer-events:none;}
        .xp-entry-label{font-size:9px;letter-spacing:0.3em;color:#22d3ee;text-transform:uppercase;margin-bottom:0.6rem;animation:xp-fade-up 0.8s 0.2s both;text-align:center;}
        .xp-entry-heading{font-size:clamp(36px,8vw,72px);font-weight:900;letter-spacing:-2px;text-align:center;background:linear-gradient(135deg,#fff 0%,#22d3ee 50%,#818cf8 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;line-height:1;animation:xp-fade-up 0.8s 0.35s both;}
        .xp-entry-sub{font-size:11px;color:#334155;letter-spacing:0.12em;text-align:center;animation:xp-fade-up 0.6s 0.55s both;margin-top:0.5rem;}
        .xp-entry-btn{margin-top:1.5rem;padding:10px 26px;border:1px solid rgba(34,211,238,0.4);border-radius:999px;background:rgba(34,211,238,0.07);color:#22d3ee;font-size:11px;letter-spacing:0.15em;cursor:pointer;transition:all 0.3s;font-family:'Inter',sans-serif;animation:xp-fade-up 0.6s 0.7s both;}
        .xp-entry-btn:hover{background:rgba(34,211,238,0.18);border-color:#22d3ee;}
        @keyframes xp-fade-up{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
        .xp-stage{position:absolute;inset:0;z-index:10;display:grid;grid-template-columns:1fr;opacity:0;transition:opacity 0.9s ease;pointer-events:none;}
        .xp-stage-active{opacity:1;pointer-events:all;}
        @media(max-width:639px){
          .xp-stage{grid-template-columns:1fr;grid-template-rows:auto 1fr;}
          .xp-s-left{padding:1rem;border-right:none!important;border-bottom:0.5px solid rgba(255,255,255,0.04);}
          .xp-s-center{min-height:280px;}
          .xp-s-right{display:none!important;}
          .xp-s-title{font-size:14px!important;min-height:2em!important;}
          .xp-s-desc{font-size:10px!important;min-height:3em!important;line-height:1.7!important;}
        }
        @media(min-width:640px) and (max-width:1023px){
          .xp-stage{grid-template-columns:200px 1fr;}
          .xp-s-right{display:none!important;}
        }
        @media(min-width:1024px){
          .xp-stage{grid-template-columns:220px 1fr 230px;}
          .xp-s-right{display:flex!important;}
        }
        .xp-s-left{padding:1.5rem 1rem;display:flex;flex-direction:column;justify-content:center;border-right:0.5px solid rgba(255,255,255,0.04);}
        .xp-eyebrow{font-size:8px;letter-spacing:0.25em;color:#22d3ee;text-transform:uppercase;margin-bottom:0.4rem;}
        .xp-s-title{font-size:clamp(13px,1.6vw,20px);font-weight:900;line-height:1.2;margin-bottom:0.6rem;min-height:2.2em;}
        .xp-cursor{display:inline-block;width:2px;height:1em;background:#22d3ee;margin-left:2px;vertical-align:middle;animation:xp-blink 0.8s step-end infinite;}
        @keyframes xp-blink{0%,100%{opacity:1;}50%{opacity:0;}}
        .xp-s-desc{font-size:10px;color:#475569;line-height:1.8;margin-bottom:0.8rem;min-height:3.5em;}
        .xp-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto;}
        .xp-tag{font-size:8px;padding:2px 8px;border-radius:999px;background:rgba(34,211,238,0.07);border:0.5px solid rgba(34,211,238,0.2);color:#67e8f9;transition:all 0.3s;}
        .xp-step-counter{margin-top:0.8rem;display:flex;gap:5px;align-items:center;}
        .xp-scdot{width:5px;height:5px;border-radius:50%;background:#0f172a;border:1px solid #1e293b;transition:all 0.4s cubic-bezier(0.34,1.56,0.64,1);}
        .xp-scdot-done{background:#6366f1!important;border-color:#6366f1!important;box-shadow:0 0 4px rgba(99,102,241,0.6)!important;}
        .xp-scdot-now{background:#22d3ee!important;border-color:#22d3ee!important;box-shadow:0 0 8px #22d3ee!important;transform:scale(1.5)!important;}
        .xp-skills-ctr{margin-top:0.6rem;display:flex;align-items:center;gap:6px;}
        .xp-sc-num{font-size:18px;font-weight:900;color:#22d3ee;line-height:1;min-width:28px;text-shadow:0 0 12px rgba(34,211,238,0.6);}
        .xp-sc-label{font-size:8px;color:#1e293b;letter-spacing:0.1em;}
        .xp-s-center{position:relative;overflow:hidden;}
        .xp-s-center svg{width:100%;height:100%;position:absolute;inset:0;}
        .xp-av-wrap{position:absolute;transform:translate(-50%,-50%);transition:left 0.85s cubic-bezier(0.4,0,0.2,1),top 0.85s cubic-bezier(0.4,0,0.2,1);z-index:6;}
        .xp-av-ring{position:absolute;inset:-8px;border-radius:50%;border:1px solid rgba(34,211,238,0.25);animation:xp-av-breathe 2.5s ease-in-out infinite;pointer-events:none;}
        .xp-av-ring2{position:absolute;inset:-16px;border-radius:50%;border:1px solid rgba(34,211,238,0.1);animation:xp-av-breathe 2.5s ease-in-out infinite 0.4s;pointer-events:none;}
        @keyframes xp-av-breathe{0%,100%{transform:scale(1);opacity:0.5;}50%{transform:scale(1.12);opacity:1;}}
        .xp-av-circle{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#0e7490,#22d3ee,#818cf8);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:900;border:2px solid rgba(255,255,255,0.3);box-shadow:0 0 20px rgba(34,211,238,0.8),0 0 40px rgba(34,211,238,0.3);transition:all 0.4s;animation:xp-av-pulse 2.5s ease-in-out infinite;}
        @keyframes xp-av-pulse{0%,100%{box-shadow:0 0 20px rgba(34,211,238,0.8),0 0 40px rgba(34,211,238,0.3);}50%{box-shadow:0 0 28px rgba(34,211,238,1),0 0 56px rgba(34,211,238,0.5);}}
        .xp-av-flash .xp-av-circle{animation:xp-key-flash 0.4s ease!important;}
        @keyframes xp-key-flash{0%{box-shadow:0 0 20px rgba(34,211,238,0.8);}40%{box-shadow:0 0 0 12px rgba(255,255,255,0.2),0 0 50px rgba(255,255,255,0.8);background:linear-gradient(135deg,#a5f3fc,#c7d2fe,#e879f9);}100%{box-shadow:0 0 20px rgba(34,211,238,0.8);background:linear-gradient(135deg,#0e7490,#22d3ee,#818cf8);}}
        .xp-pi-wrap{position:absolute;transform:translate(-50%,-50%);z-index:4;transition:all 0.5s ease;}
        .xp-holo-ring{position:absolute;inset:-6px;border-radius:50%;border:1px solid rgba(34,211,238,0);pointer-events:none;transition:all 0.5s ease;}
        .xp-holo-ring2{position:absolute;inset:-12px;border-radius:50%;border:1px dashed rgba(34,211,238,0);pointer-events:none;transition:all 0.5s ease;}
        .xp-pi{width:34px;height:34px;border-radius:50%;background:rgba(8,11,22,0.92);border:1.5px solid rgba(34,211,238,0.2);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;transition:all 0.5s cubic-bezier(0.34,1.56,0.64,1);position:relative;}
        .xp-pi .xp-pi-lbl{font-size:5.5px;color:#334155;letter-spacing:0.03em;margin-top:1px;font-weight:600;}
        .xp-pi-active .xp-holo-ring{border-color:rgba(34,211,238,0.5);animation:xp-holo-spin 3s linear infinite;}
        .xp-pi-active .xp-holo-ring2{border-color:rgba(99,102,241,0.3);animation:xp-holo-spin-rev 4s linear infinite;}
        @keyframes xp-holo-spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
        @keyframes xp-holo-spin-rev{from{transform:rotate(0deg);}to{transform:rotate(-360deg);}}
        .xp-pi-active .xp-pi{border-color:#22d3ee;box-shadow:0 0 0 3px rgba(34,211,238,0.15),0 0 20px rgba(34,211,238,0.7);transform:scale(1.3);animation:xp-pulse-icon 1.6s ease-in-out infinite;}
        .xp-pi-active .xp-pi .xp-pi-lbl{color:#67e8f9;}
        .xp-pi-done .xp-holo-ring{border-color:rgba(99,102,241,0.3);}
        .xp-pi-done .xp-pi{border-color:#6366f1;box-shadow:0 0 12px rgba(99,102,241,0.4);background:rgba(99,102,241,0.08);}
        .xp-pi-flash .xp-pi{animation:xp-icon-bright 0.4s ease!important;}
        @keyframes xp-icon-bright{0%,100%{filter:brightness(1);}50%{filter:brightness(3) saturate(2);}}
        @keyframes xp-pulse-icon{0%,100%{box-shadow:0 0 0 3px rgba(34,211,238,0.15),0 0 20px rgba(34,211,238,0.7);}50%{box-shadow:0 0 0 8px rgba(34,211,238,0.08),0 0 32px rgba(34,211,238,0.9);}}
        .xp-pi-tooltip{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%) translateY(8px);background:rgba(8,11,22,0.95);border:0.5px solid rgba(34,211,238,0.4);border-radius:6px;padding:3px 8px;font-size:7px;color:#22d3ee;white-space:nowrap;opacity:0;pointer-events:none;transition:all 0.35s ease;}
        .xp-pi-active .xp-pi-tooltip{opacity:1;transform:translateX(-50%) translateY(0);}
        .xp-tool-chips{position:absolute;top:50%;left:50%;pointer-events:none;z-index:10;}
        .xp-tool-chip{position:absolute;transform:translate(-50%,-50%) scale(0);opacity:0;background:rgba(8,11,22,0.96);border:1px solid rgba(34,211,238,0.25);border-radius:999px;padding:3px 10px;font-size:7.5px;font-weight:700;color:#22d3ee;white-space:nowrap;transition:transform 0.5s cubic-bezier(0.34,1.56,0.64,1),opacity 0.4s ease;}
        @media(max-width:400px){.xp-tool-chip{display:none;}}
        .xp-s-right{padding:1.2rem 0.8rem;flex-direction:column;justify-content:center;border-left:0.5px solid rgba(255,255,255,0.04);}
        .xp-r-header{font-size:8px;letter-spacing:0.2em;color:#334155;text-transform:uppercase;margin-bottom:0.5rem;}
        .xp-glass-cards{display:flex;flex-direction:column;gap:5px;}
        .xp-gc{background:rgba(255,255,255,0.015);border:0.5px solid rgba(255,255,255,0.05);border-radius:10px;padding:8px 10px;transition:all 0.45s cubic-bezier(0.22,1,0.36,1);opacity:1;position:relative;overflow:hidden;}
        .xp-gc-lit{background:rgba(34,211,238,0.06)!important;border-color:rgba(34,211,238,0.25)!important;}
        .xp-gc-done{opacity:0!important;pointer-events:none;transform:translateX(28px)!important;}
        .xp-gc-future{opacity:0!important;pointer-events:none;transform:translateX(28px)!important;}
        .xp-gc-slide{animation:xp-card-slide 0.5s cubic-bezier(0.22,1,0.36,1) both;}
        @keyframes xp-card-slide{from{transform:translateX(55px);opacity:0;}to{transform:translateX(0);opacity:1;}}
        .xp-gc-num{font-size:7px;color:#22d3ee;letter-spacing:0.15em;margin-bottom:2px;font-weight:700;}
        .xp-gc-title{font-size:10px;font-weight:800;color:#e2e8f0;margin-bottom:3px;}
        .xp-gc-body{font-size:8.5px;color:#334155;line-height:1.6;}
        .xp-gc-lit .xp-gc-body{color:#64748b!important;}
        .xp-nav{position:absolute;bottom:0.8rem;left:50%;transform:translateX(-50%);display:flex;gap:6px;z-index:30;align-items:center;}
        .xp-nb{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,0.03);border:0.5px solid rgba(255,255,255,0.08);color:#475569;cursor:pointer;font-size:12px;display:flex;align-items:center;justify-content:center;transition:all 0.25s;backdrop-filter:blur(8px);}
        .xp-nb:hover{background:rgba(34,211,238,0.15);border-color:rgba(34,211,238,0.5);color:#fff;}
        .xp-nb:disabled{opacity:0.15;cursor:default;}
        .xp-step-label{font-size:9px;color:#1e293b;letter-spacing:0.12em;min-width:50px;text-align:center;}
        .xp-ap-wrap{position:relative;width:30px;height:30px;cursor:pointer;}
        .xp-ap-wrap svg{position:absolute;inset:0;transform:rotate(-90deg);}
        .xp-ap-ring{fill:none;stroke:rgba(34,211,238,0.12);stroke-width:2;}
        .xp-ap-prog{fill:none;stroke:#22d3ee;stroke-width:2;stroke-linecap:round;transition:stroke-dashoffset 0.1s linear;stroke-dasharray:96;stroke-dashoffset:96;}
        .xp-ap-btn{position:absolute;inset:4px;border-radius:50%;background:rgba(255,255,255,0.03);border:0.5px solid rgba(255,255,255,0.08);color:#475569;font-size:10px;display:flex;align-items:center;justify-content:center;}
        .xp-ap-playing .xp-ap-btn{color:#22d3ee;}
        .xp-glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 100%,rgba(34,211,238,0.18),transparent 60%);pointer-events:none;opacity:0;transition:opacity 1.2s ease;z-index:8;}
        .xp-glow-show{opacity:1!important;}
        .xp-cta{position:absolute;top:50%;left:50%;transform:translate(-50%,-42%);z-index:50;opacity:0;transition:opacity 0.8s ease,transform 0.8s cubic-bezier(0.22,1,0.36,1);pointer-events:none;width:90%;max-width:300px;}
        .xp-cta-show{opacity:1!important;transform:translate(-50%,-50%)!important;pointer-events:all!important;}
        .xp-cta-card{background:rgba(8,11,22,0.97);border:1px solid rgba(34,211,238,0.4);border-radius:16px;padding:20px 24px;text-align:center;backdrop-filter:blur(28px);box-shadow:0 0 50px rgba(34,211,238,0.25);animation:xp-cta-appear 0.6s ease both;}
        @keyframes xp-cta-appear{from{transform:scale(0.88);opacity:0;}to{transform:scale(1);opacity:1;}}
        .xp-cta-hdg{font-size:8px;color:#334155;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:4px;}
        .xp-cta-txt{font-size:14px;color:#22d3ee;font-weight:900;margin-bottom:4px;}
        .xp-cta-sub{font-size:8px;color:#334155;margin-top:2px;}
        .xp-cta-detail{font-size:9px;color:#818cf8;margin-top:5px;font-style:italic;}
        .xp-cta-btn{margin-top:10px;padding:6px 16px;border:1px solid rgba(34,211,238,0.4);border-radius:999px;background:rgba(34,211,238,0.1);color:#22d3ee;font-size:9px;letter-spacing:0.1em;cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.3s;}
        .xp-cta-btn:hover{background:rgba(34,211,238,0.25);color:#fff;}
      `}</style>

      <div className="xp-root" ref={rootRef} id="xp-root">
        <canvas id="xp-pc" ref={pcRef} />
        <canvas id="xp-scanline" ref={scanRef} />
        <canvas id="xp-trail" ref={trailRef} />
        <canvas id="xp-confetti" ref={confRef} />
        <div className="xp-warp" ref={warpRef} />

        <div className="xp-entry" ref={entryRef}>
          <div className="xp-entry-scan" />
          <p className="xp-entry-label">Career Journey · Hari Latha</p>
          <h1 className="xp-entry-heading">EXPERIENCE</h1>
          <p className="xp-entry-sub">A journey of growth, learning &amp; building.</p>
          <button className="xp-entry-btn" id="xp-startBtn">Begin the Journey →</button>
        </div>

        <div className="xp-stage" ref={stageRef}>
          <div className="xp-s-left">
            <p className="xp-eyebrow">Work Experience</p>
            <h2 className="xp-s-title" ref={sTitleRef}><span /></h2>
            <p className="xp-s-desc" ref={sDescRef} />
            <div className="xp-tags" ref={tagsRowRef} />
            <div className="xp-step-counter" ref={stepCounterRef} />
            <div className="xp-skills-ctr">
              <span className="xp-sc-num" ref={scNumRef}>0</span>
              <span className="xp-sc-label">SKILLS UNLOCKED</span>
            </div>
          </div>

          <div className="xp-s-center" id="xp-sCenter">
            <svg id="xp-pathSvg" viewBox="0 0 200 600" preserveAspectRatio="none">
              <defs>
                <linearGradient id="xp-pg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="50%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#e879f9" />
                </linearGradient>
                <filter id="xp-outerGlow" x="-50%" y="-5%" width="200%" height="110%">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="blur" /></feMerge>
                </filter>
                <filter id="xp-progGlow" x="-50%" y="-5%" width="200%" height="110%">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <path d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="rgba(34,211,238,0.06)" strokeWidth="32" fill="none" filter="url(#xp-outerGlow)" />
              <path d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="rgba(34,211,238,0.09)" strokeWidth="20" fill="none" strokeLinecap="round" />
              <path d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="rgba(8,11,22,0.98)" strokeWidth="12" fill="none" strokeLinecap="round" />
              <path d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="rgba(34,211,238,0.45)" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="rgba(129,140,248,0.25)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M99,40 C54,120 144,200 99,290 C54,375 144,455 99,555" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path ref={progPathRef} id="xp-progPath" d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="url(#xp-pg)" strokeWidth="3" fill="none" filter="url(#xp-progGlow)" strokeLinecap="round" />
              <path ref={progHlRef} id="xp-progHl" d="M100,40 C55,120 145,200 100,290 C55,375 145,455 100,555" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" fill="none" strokeLinecap="round" style={{ strokeDasharray: 500, strokeDashoffset: 500 }} />
            </svg>

            {[
              { id: 'xp-pi0', l: '50%', t: '7%', emoji: '🏢', lbl: 'START', tip: 'Joined Digisailor', chips: 'xp-chips0' },
              { id: 'xp-pi1', l: '28%', t: '27%', emoji: '⚛️', lbl: 'FRONTEND', tip: 'Frontend Dev', chips: 'xp-chips1' },
              { id: 'xp-pi2', l: '72%', t: '48%', emoji: '🐍', lbl: 'BACKEND', tip: 'Backend Dev', chips: 'xp-chips2' },
              { id: 'xp-pi3', l: '28%', t: '70%', emoji: '🌐', lbl: 'API', tip: 'APIs & Deployment', chips: 'xp-chips3' },
              { id: 'xp-pi4', l: '50%', t: '91%', emoji: '🏆', lbl: 'DONE', tip: "Let's Work!", chips: 'xp-chips4' },
            ].map(icon => (
              <div key={icon.id} className="xp-pi-wrap" id={icon.id} style={{ left: icon.l, top: icon.t }}>
                <div className="xp-holo-ring" /><div className="xp-holo-ring2" />
                <div className="xp-pi"><span>{icon.emoji}</span><span className="xp-pi-lbl">{icon.lbl}</span></div>
                <div className="xp-pi-tooltip">{icon.tip}</div>
                <div className="xp-tool-chips" id={icon.chips} />
              </div>
            ))}

            <div className="xp-av-wrap" ref={avatarRef} id="xp-avatarWrap" style={{ left: '50%', top: '7%' }}>
              <div className="xp-av-ring" /><div className="xp-av-ring2" />
              <div className="xp-av-circle" id="xp-avatarCircle">H</div>
            </div>
          </div>

          <div className="xp-s-right">
            <p className="xp-r-header" ref={rHeaderRef}>Digisailor · Dec 2025</p>
            <div className="xp-glass-cards">
              {cardData.map((c, i) => (
                <div className="xp-gc" key={i} id={`xp-gc${i}`}>
                  <p className="xp-gc-num">{c.num}</p>
                  <p className="xp-gc-title">{c.title}</p>
                  <p className="xp-gc-body">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="xp-glow" ref={glowEndRef} />
        <div className="xp-cta" ref={finalCtaRef}>
          <div className="xp-cta-card">
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#0e7490,#22d3ee,#818cf8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: '#fff', margin: '0 auto 8px', border: '2px solid rgba(255,255,255,0.2)', boxShadow: '0 0 24px rgba(34,211,238,0.7)' }}>H</div>
            <p className="xp-cta-hdg">Come on —</p>
            <p className="xp-cta-txt">Let's Work Together! 🤝</p>
            <p className="xp-cta-sub">Open to full-time roles &amp; real opportunities</p>
            <p className="xp-cta-detail">I build, I ship, I grow — when can we start?</p>
            <button className="xp-cta-btn" onClick={() => window.location.href = 'mailto:harilatha946@gmail.com'}>Get in Touch →</button>
          </div>
        </div>

        <div className="xp-nav" ref={navRef} style={{ display: 'none' }}>
          <button className="xp-nb" id="xp-btnP" ref={btnPRef} disabled aria-label="Previous step">↑</button>
          <span className="xp-step-label" ref={stepLblRef}>01 / 05</span>
          <div className="xp-ap-wrap" ref={apWrapRef} title="Auto-play" aria-label="Toggle auto-play">
            <svg viewBox="0 0 34 34">
              <circle className="xp-ap-ring" cx="17" cy="17" r="15.3" />
              <circle className="xp-ap-prog" ref={apRingRef} cx="17" cy="17" r="15.3" />
            </svg>
            <div className="xp-ap-btn" ref={apBtnRef}>▶</div>
          </div>
          <button className="xp-nb" id="xp-btnN" ref={btnNRef} aria-label="Next step">↓</button>
        </div>
      </div>
    </>
  );
}

// ── CANVAS COMPONENTS ────────────────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); let animId;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize(); window.addEventListener('resize', resize);
    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5, alpha: Math.random() * 0.5 + 0.2,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34,211,238,${p.alpha})`; ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99,102,241,${0.15 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />;
}

function GlobeCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); let animId, t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }; resize();
    const cx = () => canvas.width / 2, cy = () => canvas.height / 2, R = 32;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); t += 0.012;
      ctx.strokeStyle = 'rgba(6,182,212,0.7)'; ctx.lineWidth = 1; ctx.shadowBlur = 8; ctx.shadowColor = '#06b6d4';
      for (let lat = -80; lat <= 80; lat += 30) {
        const yr = Math.cos((lat * Math.PI) / 180) * R, y = cy() + Math.sin((lat * Math.PI) / 180) * R;
        ctx.beginPath(); ctx.ellipse(cx(), y, yr, yr * 0.25, 0, 0, Math.PI * 2); ctx.stroke();
      }
      for (let lon = 0; lon < 360; lon += 45) {
        const a = ((lon + t * 30) * Math.PI) / 180;
        ctx.beginPath();
        for (let lat2 = -90; lat2 <= 90; lat2 += 5) {
          const phi = (lat2 * Math.PI) / 180;
          const x = cx() + Math.cos(phi) * Math.cos(a) * R, y = cy() + Math.sin(phi) * R;
          lat2 === -90 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.shadowBlur = 0; animId = requestAnimationFrame(draw);
    };
    draw(); return () => { cancelAnimationFrame(animId); };
  }, []);
  return <canvas ref={canvasRef} className="w-full h-full" />;
}

function BarsCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); let animId, t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }; resize();
    const bars = [{ h: 0.4, c: '#10b981' }, { h: 0.65, c: '#f59e0b' }, { h: 0.85, c: '#3b82f6' }];
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); t += 0.02;
      const W = canvas.width, H = canvas.height, bw = W * 0.18, gap = (W - bars.length * bw) / (bars.length + 1);
      bars.forEach((b, i) => {
        const bh = b.h * H * (0.85 + Math.sin(t + i) * 0.08), x = gap + i * (bw + gap), y = H - bh;
        ctx.shadowBlur = 12; ctx.shadowColor = b.c;
        ctx.fillStyle = b.c + '33'; ctx.fillRect(x, y, bw, bh);
        ctx.fillStyle = b.c; ctx.fillRect(x, y, bw, 3); ctx.shadowBlur = 0;
      });
      animId = requestAnimationFrame(draw);
    };
    draw(); return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} className="w-full h-full" />;
}

function NodesCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); let animId, t = 0;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }; resize();
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); t += 0.015;
      const W = canvas.width, H = canvas.height;
      const nodes = [
        { x: W * 0.2, y: H * 0.5 + Math.sin(t) * 8, c: '#a855f7' },
        { x: W * 0.5, y: H * 0.3 + Math.sin(t + 1) * 8, c: '#ec4899' },
        { x: W * 0.8, y: H * 0.5 + Math.sin(t + 2) * 8, c: '#818cf8' },
        { x: W * 0.5, y: H * 0.72 + Math.sin(t + 0.5) * 6, c: '#22d3ee' },
      ];
      [[0, 1], [1, 2], [0, 3], [1, 3], [2, 3]].forEach(([a, b]) => {
        ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.strokeStyle = 'rgba(168,85,247,0.3)'; ctx.lineWidth = 1; ctx.stroke();
      });
      nodes.forEach(n => {
        ctx.beginPath(); ctx.arc(n.x, n.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = n.c; ctx.shadowBlur = 14; ctx.shadowColor = n.c; ctx.fill(); ctx.shadowBlur = 0;
      });
      animId = requestAnimationFrame(draw);
    };
    draw(); return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={canvasRef} className="w-full h-full" />;
}

// ── TECH LOGOS ───────────────────────────────────────────────────────────────
const TechLogo = ({ name, size = 22 }) => {
  const logos = {
    "React": (<svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.5" fill="#61dafb" /><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1.2" fill="none" /><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)" /></svg>),
    "Node.js": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#68a063"><path d="M12 1.5L2.5 7v10l9.5 5.5L21.5 17V7L12 1.5zm0 1.8l7.8 4.5v8.9L12 21.2l-7.8-4.5V7.8L12 3.3z" /></svg>),
    "Express.js": (<svg width={size} height={size} viewBox="0 0 24 24"><text x="1" y="17" fontSize="10" fontWeight="900" fontFamily="monospace" fill="#94a3b8">Ex</text></svg>),
    "Python Flask": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#f7c948"><path d="M12 2C7 2 4 6 4 10c0 2.5 1 4.5 2.5 5.5L12 22l2.5-8C16 13 17 11 17 8.5 17 5 15 2 12 2zm0 2c3.3 0 6 2.7 6 6 0 1.8-.7 3.5-2 4.8L12 19.5 8 14.8C6.7 13.5 6 11.8 6 10c0-3.3 2.7-6 6-6z" /></svg>),
    "JavaScript": (<svg width={size} height={size} viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#f7df1e" /><text x="3" y="18" fontSize="11" fontWeight="900" fontFamily="monospace" fill="#000">JS</text></svg>),
    "Tailwind CSS": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#38bdf8"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" /></svg>),
    "Bootstrap": (<svg width={size} height={size} viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#7c3aed" /><text x="4" y="18" fontSize="13" fontWeight="900" fontFamily="serif" fill="white">B</text></svg>),
    "MongoDB": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#4db33d"><path d="M12 2C9 2 7 5 7 8.5c0 2.5 1 4.5 2.5 5.5L12 22l2.5-8C16 13 17 11 17 8.5 17 5 15 2 12 2zm0 9a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" /></svg>),
    "Supabase": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#3ecf8e"><path d="M13.5 2L4 14h8l-1.5 8L20 10h-8L13.5 2z" /></svg>),
    "SQLite": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#60a5fa"><ellipse cx="12" cy="6" rx="7" ry="3" fill="#60a5fa" /><path d="M5 6v4c0 1.66 3.13 3 7 3s7-1.34 7-3V6c0 1.66-3.13 3-7 3S5 7.66 5 6z" fill="#60a5fa" opacity="0.7" /></svg>),
    "Firebase": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#fb923c"><path d="M5.3 17.7L8 5.3l4 7.5-6.7 4.9zM18.7 17.7L12 2l-1.5 5.3 8.2 10.4zM5.3 17.7L12 22l6.7-4.3H5.3z" /></svg>),
    "REST APIs": (<svg width={size} height={size} viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="6" height="10" rx="2" fill="#a78bfa" /><rect x="16" y="7" width="6" height="10" rx="2" fill="#a78bfa" /><path d="M8 12h8M13 9l3 3-3 3" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" /></svg>),
    "Twilio": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#e879f9"><circle cx="12" cy="12" r="10" fill="#e879f9" opacity="0.15" stroke="#e879f9" strokeWidth="1.5" /><circle cx="9" cy="9" r="1.8" fill="#e879f9" /><circle cx="15" cy="9" r="1.8" fill="#e879f9" /><circle cx="9" cy="15" r="1.8" fill="#e879f9" /><circle cx="15" cy="15" r="1.8" fill="#e879f9" /></svg>),
    "JWT": (<svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M12 2v8M12 14v8" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="12" r="2.5" fill="#f472b6" /></svg>),
    "Git & GitHub": (<svg width={size} height={size} viewBox="0 0 24 24" fill="#e2e8f0"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>),
    "Postman": (<svg width={size} height={size} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#f97316" opacity="0.15" stroke="#f97316" strokeWidth="1.5" /><path d="M8 12h8M14 9l3 3-3 3" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  };
  return logos[name] || <div style={{ width: size, height: size, background: 'rgba(255,255,255,0.1)', borderRadius: 4 }} />;
};

// ── SECTION HEADER ───────────────────────────────────────────────────────────
function SectionHeader({ icon: Icon, label, color = 'cyan' }) {
  const colors = {
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    teal: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  };
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}
      className="flex items-center gap-3 mb-4">
      <div className={`p-2 rounded-xl border ${colors[color]}`}><Icon size={20} /></div>
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white">{label}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-2" />
    </motion.div>
  );
}

// ── GLASS CARD ───────────────────────────────────────────────────────────────
function GlassCard({ children, className = '', accent = '', delay = 0, hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hover ? { y: -4 } : {}}
      className={`relative rounded-2xl border border-white/8 overflow-hidden ${className}`}
      style={{
        background: 'linear-gradient(135deg,rgba(255,255,255,0.04) 0%,rgba(255,255,255,0.01) 100%)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.05),0 20px 60px rgba(0,0,0,0.4)',
      }}>
      {accent && <div className={`absolute top-0 left-0 right-0 h-[2px] ${accent}`} />}
      {children}
    </motion.div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState('about');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const resumeRef = useRef(null);

  const nav = (sec) => { setActive(sec); setMenuOpen(false); window.scrollTo(0, 0); };

  const profile = {
    name: "HARI LATHA",
    location: "Thoothukudi, Tamil Nadu",
    email: "harilatha946@gmail.com",
    phone: "8015395735",
    linkedin: "https://linkedin.com/in/hari-latha-979281281",
    github: "https://github.com/harilatha946",
  };

  const skills = [
    { name: "React", category: "Frontend", color: "#61dafb" },
    { name: "Node.js", category: "Backend", color: "#68a063" },
    { name: "Express.js", category: "Backend", color: "#94a3b8" },
    { name: "Python Flask", category: "Backend", color: "#f7c948" },
    { name: "JavaScript", category: "Languages", color: "#f7df1e" },
    { name: "Tailwind CSS", category: "Frontend", color: "#38bdf8" },
    { name: "Bootstrap", category: "Frontend", color: "#7c3aed" },
    { name: "MongoDB", category: "Database", color: "#4db33d" },
    { name: "Supabase", category: "Database", color: "#3ecf8e" },
    { name: "SQLite", category: "Database", color: "#60a5fa" },
    { name: "Firebase", category: "Database", color: "#fb923c" },
    { name: "REST APIs", category: "Tools", color: "#a78bfa" },
    { name: "Twilio", category: "Tools", color: "#e879f9" },
    { name: "JWT", category: "Tools", color: "#f472b6" },
    { name: "Git & GitHub", category: "Tools", color: "#e2e8f0" },
    { name: "Postman", category: "Tools", color: "#f97316" },
  ];

  const projects = [
    {
      title: "Hyperlocal Disaster Management System",
      duration: "01/2026 – 04/2026",
      tech: ["React", "Node.js", "Leaflet.js", "Twilio API", "OpenWeather API"],
      color: "#06b6d4", canvas: <GlobeCanvas />,
      details: [
        "Real-time emergency response platform with live map visualization supporting 100+ concurrent users.",
        "Integrated Twilio SMS API for automated alerts and OpenWeather API for live environmental data.",
        "Implemented RBAC enabling coordinators to manage incident workflows across geographic zones.",
      ],
    },
    {
      title: "Task Management System",
      duration: "02/2026 – 05/2026",
      tech: ["MERN Stack", "Supabase", "JWT", "Google Drive API"],
      color: "#a855f7", canvas: <NodesCanvas />,
      details: [
        "Multi-user productivity app with secure JWT authentication and real-time task sync via Supabase.",
        "Integrated Google Drive API for cloud file storage and automated reminder workflows.",
        "Scalable backend enabling live collaborative task tracking for teams of up to 50 users.",
      ],
    },
    {
      title: "Personal Finance Tracker",
      duration: "08/2025 – 11/2025",
      tech: ["Python Flask", "SQLite", "Chart.js", "JavaScript"],
      color: "#10b981", canvas: <BarsCanvas />,
      details: [
        "Full-stack budgeting app with dynamic expense categorization and Chart.js visualizations.",
        "RESTful Flask backend with SQLite handling 500+ expense records efficiently.",
        "Real-time frontend chart updates and filter controls for date-range analysis.",
      ],
    },
  ];

  const education = [
    {
      degree: "M.Sc. Computer Science with AI", college: "Kamaraj College",
      duration: "08/2024 – 04/2026", loc: "Thoothukudi", status: "Ongoing",
      summary: "Specializing in Artificial Intelligence and Machine Learning. Coursework covers deep learning, neural networks, NLP, and advanced algorithms.",
    },
    {
      degree: "B.Sc. Computer Science", college: "Kamaraj College (Autonomous)",
      duration: "08/2021 – 04/2024", loc: "Thoothukudi", status: "Completed",
      summary: "Core subjects: data structures, algorithms, database systems, and software engineering. Built a solid foundation in programming across three years.",
    },
  ];

  const navLinks = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];

  const viewResume = () => { window.open('/resume.pdf', '_blank'); setResumeOpen(false); };
  const downloadResume = () => {
    setDownloading(true); setResumeOpen(false);
    const a = document.createElement('a');
    a.href = '/resume.pdf'; a.download = 'Hari_Latha_Resume.pdf';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => setDownloading(false), 1500);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target)) setResumeOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      className="min-h-screen bg-[#080B16] text-white overflow-x-hidden"
      style={{ fontFamily: "'Inter',system-ui,sans-serif" }}
      onMouseMove={e => setMousePos({ x: e.clientX, y: e.clientY })}
    >
      {showSplash && <WelcomeSplash onDone={() => setShowSplash(false)} />}

      <div className="pointer-events-none fixed inset-0 z-0 hidden md:block"
        style={{ background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px,rgba(99,102,241,0.08),transparent 50%)` }} />
      <div className="fixed top-[-15%] left-[-5%] w-[60vw] h-[60vw] rounded-full bg-cyan-900/20 blur-[200px] pointer-events-none z-0" />
      <div className="fixed bottom-[-15%] right-[-5%] w-[55vw] h-[55vw] rounded-full bg-violet-900/20 blur-[200px] pointer-events-none z-0" />

      {/* ── NAV ── */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 border-b border-white/5"
        style={{ background: 'rgba(8,11,22,0.9)', backdropFilter: 'blur(20px)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <motion.button whileHover={{ scale: 1.04 }} onClick={() => nav('about')}
            className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            {profile.name.split(' ')[0]}.dev
          </motion.button>

          <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium">
            {navLinks.map(l => (
              <button key={l} onClick={() => nav(l)}
                className={`capitalize transition-colors relative group py-1 ${active === l ? 'text-cyan-400' : 'text-slate-400 hover:text-cyan-400'}`}>
                {l}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-violet-400 rounded-full transition-all duration-300 ${active === l ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => nav('contact')}
              className="px-4 py-2 text-xs font-black uppercase tracking-widest rounded-full text-slate-950"
              style={{ background: 'linear-gradient(90deg,#22d3ee,#818cf8)' }}>
              Hire Me
            </motion.button>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-400 hover:text-white p-2 -mr-1">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5 px-6 py-3 flex flex-col gap-0"
              style={{ background: 'rgba(8,11,22,0.98)' }}
            >
              {navLinks.map(l => (
                <button key={l} onClick={() => nav(l)}
                  className={`text-left capitalize py-3 text-sm border-b border-white/5 last:border-0 transition-colors flex items-center justify-between ${active === l ? 'text-cyan-400' : 'text-slate-300'}`}>
                  {l}
                  {active === l && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                </button>
              ))}
              <button onClick={() => nav('contact')}
                className="mt-3 py-2.5 text-xs font-black uppercase tracking-widest rounded-full text-slate-950"
                style={{ background: 'linear-gradient(90deg,#22d3ee,#818cf8)' }}>
                Hire Me
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── MAIN ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <AnimatePresence mode="wait">

          {active === 'about' && (
            <motion.section key="about"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="py-8 sm:py-10 md:py-14 max-w-3xl"
            >
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/8 text-cyan-400 text-xs font-bold mb-6 sm:mb-10 tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Actively Building Production Web Apps
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 sm:mb-4 leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">HARILATHA</span>
              </motion.h1>

              <motion.h2 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-300 mb-5 sm:mb-6">
                Full Stack Developer
              </motion.h2>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                className="text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-7 sm:mb-10 max-w-2xl">
                I am a Full Stack Developer with hands-on experience in building production-grade web applications using the MERN stack and Python Flask. My expertise lies in designing and consuming RESTful APIs, integrating third-party services, and delivering scalable applications. Currently pursuing an M.Sc. in Computer Science with AI.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 border border-white/10 px-3 sm:px-4 py-2 rounded-xl bg-white/3">
                  <MapPin size={13} className="text-slate-400 shrink-0" /> {profile.location}
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 border border-white/10 px-3 sm:px-4 py-2 rounded-xl bg-white/3">
                  <Phone size={13} className="text-slate-400 shrink-0" /> {profile.phone}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-2 sm:gap-3">
                <a href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold text-slate-950 hover:opacity-90 transition-all"
                  style={{ background: 'linear-gradient(90deg,#22d3ee,#818cf8)' }}>
                  <Mail size={15} /> Email Me
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"
                  className="p-2.5 sm:p-3 rounded-xl border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all bg-white/3">
                  <LinkedinSVG size={18} />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer"
                  className="p-2.5 sm:p-3 rounded-xl border border-white/10 text-slate-300 hover:text-violet-400 hover:border-violet-500/40 transition-all bg-white/3">
                  <GithubSVG size={18} />
                </a>

                <div className="relative" ref={resumeRef}>
                  <button
                    onClick={() => setResumeOpen(prev => !prev)}
                    className="flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold text-white hover:opacity-90 transition-all border border-white/20"
                    style={{ background: 'linear-gradient(90deg,#0e7490,#7c3aed)' }}>
                    <Download size={15} /> Resume ▾
                  </button>
                  {resumeOpen && (
                    <div
                      className="absolute top-full left-0 mt-2 w-48 rounded-xl border border-white/10 overflow-hidden shadow-2xl"
                      style={{ background: 'rgba(10,14,26,0.98)', backdropFilter: 'blur(20px)', zIndex: 9999 }}>
                      <button onClick={viewResume}
                        className="w-full px-4 py-3 text-left text-sm text-slate-300 hover:bg-white/8 hover:text-cyan-400 transition-colors flex items-center gap-2.5 font-medium">
                        <span>👁️</span> View Resume
                      </button>
                      <div style={{ height: 1, background: 'rgba(255,255,255,0.06)' }} />
                      <button onClick={downloadResume} disabled={downloading}
                        className="w-full px-4 py-3 text-left text-sm text-slate-300 hover:bg-white/8 hover:text-cyan-400 transition-colors flex items-center gap-2.5 font-medium disabled:opacity-50">
                        {downloading ? <span>⏳</span> : <span>⬇️</span>}
                        {downloading ? 'Downloading...' : 'Download Resume'}
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.section>
          )}

          {active === 'experience' && (
            <motion.section key="experience"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="py-4 sm:py-6"
            >
              <SectionHeader icon={Cpu} label="Career Milestone" color="cyan" />
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
                <ExperienceStory />
              </motion.div>
            </motion.section>
          )}

          {active === 'projects' && (
            <motion.section key="projects"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="py-6 sm:py-8"
            >
              <SectionHeader icon={Layers} label="Featured Projects" color="teal" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {projects.map((proj, i) => (
                  <GlassCard key={i} delay={i * 0.06} className="p-4 sm:p-5 lg:p-6 flex flex-col group">
                    <div className="h-[110px] sm:h-[130px] lg:h-[140px] rounded-xl overflow-hidden mb-4"
                      style={{ background: 'rgba(0,0,0,0.5)', boxShadow: `inset 0 0 25px ${proj.color}25` }}>
                      {proj.canvas}
                    </div>
                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                      <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 border border-white/8 px-2 py-0.5 rounded bg-white/3">{proj.duration}</span>
                      <a href={profile.github} target="_blank" rel="noreferrer"
                        className="text-slate-600 hover:text-cyan-400 transition-colors p-1">
                        <ExternalLink size={13} />
                      </a>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-2 sm:mb-3 leading-snug group-hover:text-cyan-300 transition-colors">{proj.title}</h3>
                    <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4 flex-1">
                      {proj.details.map((d, di) => (
                        <li key={di} className="text-slate-500 text-[11px] sm:text-xs leading-relaxed flex gap-1.5">
                          <span style={{ color: proj.color }} className="shrink-0 mt-0.5">▸</span>{d}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {proj.tech.map(t => (
                        <span key={t} className="text-[9px] sm:text-[10px] font-mono border border-white/8 px-1.5 sm:px-2 py-0.5 rounded text-slate-400 bg-white/3">{t}</span>
                      ))}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: `linear-gradient(90deg,${proj.color},transparent)` }} />
                  </GlassCard>
                ))}
              </div>
            </motion.section>
          )}

          {active === 'skills' && (
            <motion.section key="skills"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="py-6 sm:py-10"
            >
              <SectionHeader icon={Code} label="Tech Stack & Tools" color="cyan" />
              {['Languages', 'Frontend', 'Backend', 'Database', 'Tools'].map(cat => {
                const catSkills = skills.filter(s => s.category === cat);
                return (
                  <div key={cat} className="mb-5 sm:mb-6">
                    <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-slate-600 font-bold mb-2 sm:mb-3">{cat}</p>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5">
                      {catSkills.map((sk, i) => (
                        <motion.div key={i}
                          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}
                          whileHover={{ y: -3, scale: 1.05 }}
                          className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-white/8 cursor-default"
                          style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = sk.color + '50'; e.currentTarget.style.boxShadow = `0 0 16px ${sk.color}20`; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}>
                          <TechLogo name={sk.name} size={18} />
                          <span className="text-xs sm:text-sm font-semibold text-slate-200">{sk.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.section>
          )}

          {active === 'education' && (
            <motion.section key="education"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="py-6 sm:py-10 mb-16"
            >
              <SectionHeader icon={GraduationCap} label="Academic Background" color="amber" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {education.map((edu, i) => (
                  <GlassCard key={i} delay={i * 0.08} accent="bg-gradient-to-r from-amber-500/60 to-transparent" className="p-4 sm:p-6">
                    <div className="flex justify-between items-start mb-3 sm:mb-4 gap-2">
                      <span className="text-[9px] sm:text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 sm:px-3 py-1 rounded-full border border-amber-500/20 uppercase tracking-wider">{edu.duration}</span>
                      <span className={`text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${edu.status === 'Ongoing' ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20' : 'text-slate-400 bg-slate-500/10 border border-slate-500/20'}`}>{edu.status}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-white">{edu.degree}</h3>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1 font-medium">{edu.college}</p>
                    <p className="text-slate-600 text-xs mt-2 sm:mt-3 flex items-center gap-1.5 font-mono"><MapPin size={10} /> {edu.loc}</p>
                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/5">
                      <p className="text-slate-400 text-xs leading-relaxed">{edu.summary}</p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.section>
          )}

          {active === 'contact' && (
            <motion.section key="contact"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="py-6 sm:py-8 mb-8"
            >
              <SectionHeader icon={Send} label="Get In Touch" color="emerald" />
              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(100,200,255,0.1)',
                borderRadius: 20, overflow: 'hidden',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 20px 60px rgba(0,0,0,0.4)',
                position: 'relative',
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #22d3ee, #818cf8, #c084fc)' }} />
                <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: 250, height: 250, background: 'radial-gradient(circle, rgba(0,210,220,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: 200, height: 200, background: 'radial-gradient(circle, rgba(129,140,248,0.05) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 0 }}>
                  <div style={{ padding: 'clamp(1.25rem, 4vw, 2.5rem)', borderBottom: '1px solid rgba(100,200,255,0.08)', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    <div>
                      <h3 style={{ color: '#fff', fontSize: 'clamp(15px, 2.5vw, 18px)', fontWeight: 800, marginBottom: 8 }}>
                        Let's Connect &amp; Build Together
                      </h3>
                      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(12px, 2vw, 13.5px)', lineHeight: 1.75 }}>
                        Actively seeking Software Engineer, Full Stack Developer, and Associate roles. Passionate about building scalable web applications using MERN, Python, and modern frontend technologies. Ready to contribute from day one.
                      </p>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {[
                        { href: `mailto:${profile.email}`, icon: <Mail size={14} color="#22d3ee" />, text: profile.email },
                        { href: `tel:${profile.phone}`, icon: <Phone size={14} color="#22d3ee" />, text: profile.phone },
                      ].map((item, i) => (
                        <a key={i} href={item.href}
                          style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(100,200,255,0.1)', borderRadius: 12, padding: '10px 14px', textDecoration: 'none', transition: 'all 0.2s', overflow: 'hidden' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.35)'; e.currentTarget.style.background = 'rgba(34,211,238,0.05)'; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(100,200,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}>
                          {item.icon}
                          <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.text}</span>
                        </a>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[
                        { href: profile.linkedin, icon: <LinkedinSVG size={14} />, label: 'LinkedIn', hoverColor: '#22d3ee', hoverBorder: 'rgba(34,211,238,0.4)', hoverBg: 'rgba(34,211,238,0.08)' },
                        { href: profile.github, icon: <GithubSVG size={14} />, label: 'GitHub', hoverColor: '#818cf8', hoverBorder: 'rgba(129,140,248,0.4)', hoverBg: 'rgba(129,140,248,0.08)' },
                      ].map((item, i) => (
                        <a key={i} href={item.href} target="_blank" rel="noreferrer"
                          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '10px 0', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: 'rgba(255,255,255,0.65)', fontSize: 12, fontWeight: 600, textDecoration: 'none', transition: 'all 0.2s' }}
                          onMouseEnter={e => { e.currentTarget.style.borderColor = item.hoverBorder; e.currentTarget.style.color = item.hoverColor; e.currentTarget.style.background = item.hoverBg; }}
                          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}>
                          {item.icon} {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div style={{ padding: 'clamp(1.25rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                      { label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                    ].map(f => (
                      <div key={f.label}>
                        <label style={{ display: 'block', color: 'rgba(255,255,255,0.35)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 7, fontWeight: 700 }}>{f.label}</label>
                        <input type={f.type} placeholder={f.placeholder}
                          style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(100,200,255,0.12)', borderRadius: 12, padding: '11px 14px', color: '#e2e8f0', fontSize: 13, outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s, background 0.2s', caretColor: '#22d3ee' }}
                          onFocus={e => { e.target.style.borderColor = 'rgba(34,211,238,0.45)'; e.target.style.background = 'rgba(34,211,238,0.04)'; }}
                          onBlur={e => { e.target.style.borderColor = 'rgba(100,200,255,0.12)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
                      </div>
                    ))}
                    <div>
                      <label style={{ display: 'block', color: 'rgba(255,255,255,0.35)', fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 7, fontWeight: 700 }}>Message</label>
                      <textarea rows={4} placeholder="Tell me about your project or opportunity..."
                        style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(100,200,255,0.12)', borderRadius: 12, padding: '11px 14px', color: '#e2e8f0', fontSize: 13, outline: 'none', resize: 'none', boxSizing: 'border-box', fontFamily: 'inherit', transition: 'border-color 0.2s, background 0.2s', caretColor: '#22d3ee' }}
                        onFocus={e => { e.target.style.borderColor = 'rgba(34,211,238,0.45)'; e.target.style.background = 'rgba(34,211,238,0.04)'; }}
                        onBlur={e => { e.target.style.borderColor = 'rgba(100,200,255,0.12)'; e.target.style.background = 'rgba(255,255,255,0.04)'; }} />
                    </div>
                    <motion.button whileTap={{ scale: 0.97 }} whileHover={{ opacity: 0.9 }}
                      style={{ width: '100%', padding: '13px', background: 'linear-gradient(90deg, #22d3ee, #818cf8)', border: 'none', borderRadius: 12, color: '#080B16', fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
                      Send Message →
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

        </AnimatePresence>
      </main>

      <footer className="border-t border-white/5 py-6 sm:py-8 text-center"
        style={{ background: 'rgba(8,11,22,0.8)', backdropFilter: 'blur(20px)' }}>
        <p className="text-[10px] sm:text-xs text-slate-600 tracking-widest uppercase px-4">
          © 2026 Hari Latha · Full Stack Developer · All Rights Reserved
        </p>
      </footer>
    </div>
  );
}