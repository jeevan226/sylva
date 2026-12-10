import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CARE_SERVICES } from '../data/studioData';

interface HeroSectionProps {
  initialEmail: string;
  onQuickStartEmail: (email: string) => void;
  onSelectServiceAndBook: (serviceId: string) => void;
}

const HERO_REFLECTIONS = [
  {
    id: 'r1',
    quote:
      'Sylva helped me organize my thoughts when I felt overwhelmed, and gave me a calm space to reset without pressure.',
    author: 'Lara Streen',
    context: 'Principal Architect · 6-week breathwork & focus plan',
    initials: 'LS',
  },
  {
    id: 'r2',
    quote:
      'Filling out the intake took three minutes, and my very first session started with a clear understanding of my sleep patterns.',
    author: 'Dr. Philip Deibel',
    context: 'Attending Physician · Sleep & recovery care',
    initials: 'PD',
  },
  {
    id: 'r3',
    quote:
      'Being able to calibrate my weekly stress baseline before booking made every conversation grounded and restorative.',
    author: 'Maya Kapoor',
    context: 'Studio Director · Somatic assessment client',
    initials: 'MK',
  },
];

const HERO_MODALITIES = [
  { serviceId: 'breathwork-clarity', label: 'Guided Breathwork' },
  { serviceId: 'somatic-assessment', label: 'Somatic Intake' },
  { serviceId: 'sleep-recovery', label: 'Sleep & Recovery' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  initialEmail,
  onQuickStartEmail,
  onSelectServiceAndBook,
}) => {
  const [emailInput, setEmailInput] = useState(initialEmail);
  const [emailError, setEmailError] = useState('');
  const [activeReflectionIdx, setActiveReflectionIdx] = useState(0);
  const [activeModalityId, setActiveModalityId] = useState(
    HERO_MODALITIES[0].serviceId
  );
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setEmailInput(initialEmail);
  }, [initialEmail]);

  // Ambient auto-cycle for hero reflections unless user recently interacted
  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveReflectionIdx((prev) => (prev + 1) % HERO_REFLECTIONS.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  // Organic atmospheric light-and-mist botanical canvas (no external images required)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let time = 0;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 24 }, (_, idx) => ({
      x: ((idx * 37) % 100) / 100,
      y: ((idx * 53) % 100) / 100,
      r: 1.2 + (idx % 3) * 0.9,
      speed: 0.15 + (idx % 5) * 0.06,
      alpha: 0.18 + (idx % 4) * 0.08,
    }));

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Deep botanical mist backdrop
      const baseGrad = ctx.createLinearGradient(0, 0, w, h);
      baseGrad.addColorStop(0, '#2C4A32');
      baseGrad.addColorStop(0.45, '#4A6E4B');
      baseGrad.addColorStop(1, '#15291A');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      const driftX = Math.sin(time * 0.35) * 28 + pointerOffset.x * 24;
      const driftY = Math.cos(time * 0.25) * 22 + pointerOffset.y * 20;

      // Sunbeam glow orbs
      const sunOrb = ctx.createRadialGradient(
        w * 0.62 + driftX,
        h * 0.28 + driftY,
        10,
        w * 0.62 + driftX,
        h * 0.28 + driftY,
        Math.max(w, h) * 0.65
      );
      sunOrb.addColorStop(0, 'rgba(227, 238, 173, 0.56)');
      sunOrb.addColorStop(0.4, 'rgba(149, 184, 118, 0.28)');
      sunOrb.addColorStop(1, 'rgba(21, 41, 26, 0)');
      ctx.fillStyle = sunOrb;
      ctx.fillRect(0, 0, w, h);

      // Soft warm amber horizon mist
      const warmOrb = ctx.createRadialGradient(
        w * 0.25 - driftX * 0.6,
        h * 0.72 - driftY * 0.5,
        10,
        w * 0.25 - driftX * 0.6,
        h * 0.72 - driftY * 0.5,
        Math.max(w, h) * 0.55
      );
      warmOrb.addColorStop(0, 'rgba(222, 168, 114, 0.26)');
      warmOrb.addColorStop(0.55, 'rgba(92, 128, 86, 0.12)');
      warmOrb.addColorStop(1, 'rgba(21, 41, 26, 0)');
      ctx.fillStyle = warmOrb;
      ctx.fillRect(0, 0, w, h);

      // Layered organic botanical wave silhouettes
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = h * (0.58 + layer * 0.14);
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 24) {
          const wave =
            Math.sin(x * 0.008 + time * (0.3 + layer * 0.1) + layer * 1.4) *
              (22 - layer * 4) +
            Math.cos(x * 0.014 - time * 0.2) * 10;
          ctx.lineTo(x, baseY + wave + pointerOffset.y * (10 + layer * 6));
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle =
          layer === 0
            ? 'rgba(32, 57, 36, 0.32)'
            : layer === 1
              ? 'rgba(22, 43, 27, 0.45)'
              : 'rgba(13, 28, 17, 0.62)';
        ctx.fill();
      }

      // Subtle floating botanical light motes
      for (const mote of motes) {
        const mx = ((mote.x + time * 0.008 * mote.speed) % 1) * w;
        const my =
          ((mote.y - time * 0.012 * mote.speed + 10) % 1) * h;
        ctx.beginPath();
        ctx.arc(mx, my, mote.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 247, 232, ${mote.alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        time += 0.016;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [pointerOffset.x, pointerOffset.y]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx, y: ny });
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address to begin your intake.');
      return;
    }
    setEmailError('');
    onQuickStartEmail(trimmed);
  };

  const activeReflection = HERO_REFLECTIONS[activeReflectionIdx];
  const activeService =
    CARE_SERVICES.find((s) => s.id === activeModalityId) || CARE_SERVICES[0];

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pb-14 max-w-[1440px] mx-auto"
    >
      <div className="rounded-[28px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(20,35,24,0.18)] border border-[#142318]/10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[600px] lg:min-h-[680px]">
        {/* Left Panel: Organic Botanical Mesh + Editorial Headline + Quick-Start Intake Input */}
        <div className="lg:col-span-6 botanical-mesh-hero relative p-7 sm:p-11 lg:p-14 flex flex-col justify-between text-[#F6F7E8] overflow-hidden">
          {/* Subtle pointer-reactive light sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
            style={{
              background:
                'radial-gradient(circle at 28% 24%, rgba(246, 247, 232, 0.22), transparent 52%)',
              transform: `translate3d(${pointerOffset.x * 18}px, ${pointerOffset.y * 18}px, 0)`,
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-[#F6F7E8]/85">
              Holistic Mind & Somatic Studio
            </span>
            <span className="text-xs font-mono text-[#F6F7E8]/75 tabular-nums">
              In-person · Remote
            </span>
          </div>

          <div className="relative z-10 my-10 lg:my-auto max-w-xl">
            <h1 className="font-display font-normal text-[clamp(2.5rem,4.5vw,4.15rem)] leading-[1.06] tracking-tight text-[#FFFFFF] [text-wrap:balance]">
              Your mind deserves quiet clarity.
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#F6F7E8]/90 max-w-md">
              Guided somatic therapy, breathwork pacing, and restorative clinical
              care—shaped around your personal intake baseline and schedule.
            </p>
          </div>

          <div className="relative z-10 space-y-3">
            <form
              onSubmit={handleEmailSubmit}
              noValidate
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl sm:rounded-full bg-[#142318]/35 backdrop-blur-md border border-[#F6F7E8]/25 max-w-lg"
            >
              <label htmlFor="hero-intake-email" className="sr-only">
                Enter your email address
              </label>
              <input
                id="hero-intake-email"
                type="email"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  if (emailError) setEmailError('');
                }}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent px-4 py-2.5 text-sm text-[#FFFFFF] placeholder:text-[#F6F7E8]/65 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl sm:rounded-full liquid-glass-btn-light text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Begin Client Intake</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {emailError ? (
              <p role="alert" className="text-xs font-medium text-[#FFF3D6] pl-2">
                {emailError}
              </p>
            ) : (
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#F6F7E8]/80 pl-2">
                <span>Takes under 3 minutes</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onSelectServiceAndBook(activeService.id)}
                  className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
                >
                  Or jump straight to session booking
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Interactive Atmospheric Canvas + Floating Quote + Modality Dock */}
        <div className="lg:col-span-6 relative min-h-[420px] lg:h-full bg-[#1B311F] overflow-hidden flex flex-col justify-between p-7 sm:p-10">
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Contrast scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1B11]/80 via-[#0E1B11]/20 to-[#0E1B11]/30"
          />

          {/* Top right direct booking quick button inside hero media */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="text-xs text-[#F6F7E8]/80">
              <span>{activeService.category}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {activeService.durationMin} min
              </span>
            </div>

            <button
              type="button"
              onClick={() => onSelectServiceAndBook(activeService.id)}
              className="px-4 py-2 rounded-full liquid-glass-btn-light text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book {activeService.shortLabel}
            </button>
          </div>

          {/* Floating Frosted Reflection Card (mirrors 00:02–00:04) */}
          <div className="relative z-10 my-8 max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReflection.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 sm:p-6 rounded-2xl bg-[#142318]/45 backdrop-blur-md border border-[#F6F7E8]/20 text-[#F6F7E8]"
              >
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#F6F7E8]/95">
                  “{activeReflection.quote}”
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#D9E89C] text-[#142318] flex items-center justify-center text-xs font-semibold shrink-0">
                    {activeReflection.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">
                      {activeReflection.author}
                    </div>
                    <div className="text-xs text-[#F6F7E8]/70 truncate">
                      {activeReflection.context}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Interactive Controls: Reflection Pager + 3 Modality Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex items-center gap-2" role="tablist" aria-label="Client reflections">
              {HERO_REFLECTIONS.map((item, idx) => {
                const isActive = idx === activeReflectionIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View reflection from ${item.author}`}
                    onClick={() => setActiveReflectionIdx(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'w-8 bg-[#F6F7E8]'
                        : 'w-2.5 bg-[#F6F7E8]/40 hover:bg-[#F6F7E8]/70'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2">
              {HERO_MODALITIES.map((mod) => {
                const isSelected = mod.serviceId === activeModalityId;
                return (
                  <button
                    key={mod.serviceId}
                    type="button"
                    onClick={() => setActiveModalityId(mod.serviceId)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'liquid-glass-btn-light font-semibold'
                        : 'liquid-glass-btn-tint'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 opacity-80" />
                    <span>{mod.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
