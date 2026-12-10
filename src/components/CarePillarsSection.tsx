import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Check,
  Compass,
  Moon,
  Sparkles,
  Wind,
} from 'lucide-react';
import { CARE_SERVICES, TRIAGE_PROMPTS } from '../data/studioData';

interface CarePillarsSectionProps {
  onApplyFocusToIntake: (goalTag: string, recommendedServiceId: string) => void;
  onSelectServiceAndBook: (serviceId: string) => void;
}

const PILLAR_ICONS = [Wind, Moon, Compass, Sparkles];

// Node coordinates along the dual-arc curved SVG spine (viewBox 0 0 120 420)
const SPINE_NODE_POSITIONS = [
  { x: 46, y: 54 },
  { x: 26, y: 156 },
  { x: 26, y: 264 },
  { x: 46, y: 366 },
];

const WEEK_POINTS = [
  { week: 'Wk 1', guided: 28, unguided: 24, note: 'Initial baseline & breath pacing' },
  { week: 'Wk 2', guided: 46, unguided: 29, note: 'Evening cortisol wind-down' },
  { week: 'Wk 3', guided: 61, unguided: 33, note: 'Midday nervous system resets' },
  { week: 'Wk 4', guided: 74, unguided: 37, note: 'Consistent sleep onset improvement' },
  { week: 'Wk 5', guided: 82, unguided: 40, note: 'Sustained cognitive clarity' },
  { week: 'Wk 6', guided: 89, unguided: 42, note: 'Self-directed somatic mastery' },
];

export const CarePillarsSection: React.FC<CarePillarsSectionProps> = ({
  onApplyFocusToIntake,
  onSelectServiceAndBook,
}) => {
  const [activePromptId, setActivePromptId] = useState(TRIAGE_PROMPTS[0].id);
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [hoveredWeekIdx, setHoveredWeekIdx] = useState(5);

  const activePrompt =
    TRIAGE_PROMPTS.find((p) => p.id === activePromptId) || TRIAGE_PROMPTS[0];
  const activeService = CARE_SERVICES[activePillarIdx] || CARE_SERVICES[0];
  const activeNode = SPINE_NODE_POSITIONS[activePillarIdx] || SPINE_NODE_POSITIONS[0];
  const hoveredWeek = WEEK_POINTS[hoveredWeekIdx] || WEEK_POINTS[5];

  return (
    <section id="pillars" className="relative">
      {/* Part 1: Deep Botanical Forest Conversational & Rhythm Preview (00:06 - 00:13) */}
      <div className="bg-[#102315] text-[#F6F7E8] pt-20 pb-24 px-5 sm:px-8">
        <div className="max-w-[1220px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-normal text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-tight text-white [text-wrap:balance]">
              Calm, structured care tailored to your day.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F6F7E8]/75 leading-relaxed">
              Select a common concern below to preview how our clinicians adapt
              your intake and first session.
            </p>
          </div>

          {/* Interactive Prompt Selector + Clinical Response Bubble */}
          <div className="mt-10 max-w-4xl mx-auto">
            <div
              className="flex flex-wrap items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Client focus scenarios"
            >
              {TRIAGE_PROMPTS.map((prompt) => {
                const isSelected = prompt.id === activePromptId;
                return (
                  <button
                    key={prompt.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePromptId(prompt.id)}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'liquid-glass-btn-light font-semibold'
                        : 'liquid-glass-btn-tint'
                    }`}
                  >
                    “{prompt.question}”
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePrompt.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch"
              >
                <div className="md:col-span-5 rounded-2xl bg-[#1A3020] border border-[#F6F7E8]/10 p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-[#D9E89C] font-medium">
                      Client Question · {activePrompt.clientName}
                    </div>
                    <p className="mt-3 text-base text-white leading-relaxed">
                      “{activePrompt.question}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F6F7E8]/10 text-xs text-[#F6F7E8]/65">
                    Recommended Focus: {activePrompt.followUpFocus}
                  </div>
                </div>

                <div className="md:col-span-7 rounded-2xl bg-[#223C28] border border-[#D9E89C]/25 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#D9E89C]">
                        {activePrompt.practitionerName}
                      </span>
                      <span className="text-xs font-mono text-[#F6F7E8]/60">
                        Clinical Guidance
                      </span>
                    </div>
                    <p className="mt-3 text-base text-[#F6F7E8]/95 leading-relaxed">
                      {activePrompt.reply}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#F6F7E8]/70">
                      Goal: {activePrompt.goalTag}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onApplyFocusToIntake(
                          activePrompt.goalTag,
                          activePrompt.recommendedServiceId
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-btn-light text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <span>Pre-fill Intake with This Focus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Recovery Cadence Chart Card (mirrors 00:10 - 00:13) */}
          <div className="mt-14 rounded-[26px] bg-[#E8ECCF] text-[#142318] p-6 sm:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-medium text-[#496B42]">
                  Structured Somatic Pacing · 6-Week Program
                </div>
                <div className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#142318] tabular-nums">
                  {hoveredWeek.guided}% calm stability
                </div>
                <p className="text-sm sm:text-base text-[#142318]/75 leading-relaxed">
                  Clients who pair an initial somatic intake with guided weekly
                  breathwork establish measurable nervous system steadiness up
                  to 2.1x sooner than unguided self-practice.
                </p>
                <div className="pt-2 border-t border-[#142318]/10 flex items-center justify-between text-xs text-[#142318]/70">
                  <span>{hoveredWeek.week} milestone: {hoveredWeek.note}</span>
                  <span className="font-mono tabular-nums">
                    +{hoveredWeek.guided - hoveredWeek.unguided} pts vs unguided
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center justify-between text-xs text-[#142318]/70 mb-3">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#142318]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C8743B]" />
                      Guided Sylva Cadence
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#5D7B4A]" />
                      Unguided Routine
                    </span>
                  </div>
                  <span className="font-mono tabular-nums">Hover weeks to inspect</span>
                </div>

                <div className="relative bg-[#F5F7E6] rounded-2xl p-4 border border-[#142318]/10">
                  <svg
                    viewBox="0 0 560 210"
                    className="w-full h-48 overflow-visible"
                    role="img"
                    aria-label="6-week guided vs unguided calm stability curve"
                  >
                    <defs>
                      <linearGradient id="guidedFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D6874E" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#D6874E" stopOpacity="0.02" />
                      </linearGradient>
                      <linearGradient id="unguidedFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6F9154" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="#6F9154" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Gridlines */}
                    {[40, 90, 140, 180].map((y) => (
                      <line
                        key={y}
                        x1="28"
                        y1={y}
                        x2="536"
                        y2={y}
                        stroke="#142318"
                        strokeOpacity="0.08"
                        strokeDasharray="4 4"
                      />
                    ))}

                    {/* Unguided area + line */}
                    <path
                      d="M 40 165 L 136 154 L 232 146 L 328 138 L 424 132 L 520 128 L 520 185 L 40 185 Z"
                      fill="url(#unguidedFill)"
                    />
                    <path
                      d="M 40 165 L 136 154 L 232 146 L 328 138 L 424 132 L 520 128"
                      fill="none"
                      stroke="#5D7B4A"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Guided area + line */}
                    <path
                      d="M 40 156 C 100 130, 160 112, 232 94 C 310 74, 385 58, 520 38 L 520 185 L 40 185 Z"
                      fill="url(#guidedFill)"
                    />
                    <path
                      d="M 40 156 C 100 130, 160 112, 232 94 C 310 74, 385 58, 520 38"
                      fill="none"
                      stroke="#C8743B"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Interactive week nodes */}
                    {WEEK_POINTS.map((pt, idx) => {
                      const cx = 40 + idx * 96;
                      const cyGuided = 185 - pt.guided * 1.65;
                      const cyUnguided = 185 - pt.unguided * 1.35;
                      const isActive = idx === hoveredWeekIdx;
                      return (
                        <g
                          key={pt.week}
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredWeekIdx(idx)}
                          onClick={() => setHoveredWeekIdx(idx)}
                        >
                          {isActive && (
                            <line
                              x1={cx}
                              y1="26"
                              x2={cx}
                              y2="185"
                              stroke="#142318"
                              strokeOpacity="0.22"
                              strokeDasharray="3 3"
                            />
                          )}
                          <circle
                            cx={cx}
                            cy={cyUnguided}
                            r={isActive ? 5 : 3.5}
                            fill="#5D7B4A"
                            stroke="#F5F7E6"
                            strokeWidth="2"
                          />
                          <circle
                            cx={cx}
                            cy={cyGuided}
                            r={isActive ? 7 : 4.5}
                            fill="#C8743B"
                            stroke="#F5F7E6"
                            strokeWidth="2.5"
                          />
                          <text
                            x={cx}
                            y="204"
                            textAnchor="middle"
                            className="fill-[#142318]/70 text-[11px] font-mono"
                          >
                            {pt.week}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Gradient Transition into Warm Cream */}
      <div
        aria-hidden="true"
        className="h-20 bg-gradient-to-b from-[#102315] via-[#6F5838]/40 to-[#F6F7E8]"
      />

      {/* Part 2: Interactive Curved Spine Care Explorer (00:33 - 00:37) */}
      <div className="bg-[#F6F7E8] py-16 sm:py-24 px-5 sm:px-8">
        <div className="max-w-[1220px] mx-auto">
          <div className="max-w-xl mb-12">
            <h2 className="font-display font-normal text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] tracking-tight text-[#142318] [text-wrap:balance]">
              Four pathways designed to restore calm and focus.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#142318]/70 leading-relaxed">
              Explore each care pillar along the curve and carry your selection
              directly into booking.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: 4 Selectable Care Pillars */}
            <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Care pathways">
              {CARE_SERVICES.map((service, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                const isSelected = idx === activePillarIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePillarIdx(idx)}
                    className={`w-full text-left flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFFFFF] border border-[#142318]/15 shadow-sm translate-x-1'
                        : 'bg-transparent border border-transparent hover:bg-[#ECEFD9]/70'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#142318] text-[#F6F7E8]'
                          : 'bg-[#E5E8D1] text-[#2C4E31]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-[#496B42] font-medium">
                        0{idx + 1}. {service.category}
                      </div>
                      <div className="text-base font-semibold text-[#142318] truncate">
                        {service.title}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#142318]/65 tabular-nums shrink-0">
                      {service.durationMin}m
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Center: Animated Dual-Arc Curved Spine (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex lg:col-span-2 justify-center items-center h-[420px]"
            >
              <svg viewBox="0 0 120 420" className="w-28 h-full overflow-visible">
                {/* Left inward curve */}
                <path
                  d="M 78 16 C 18 110, 18 310, 78 404"
                  fill="none"
                  stroke="#142318"
                  strokeOpacity="0.18"
                  strokeWidth="1.75"
                />
                {/* Right outward mirror curve */}
                <path
                  d="M 88 16 C 102 120, 102 300, 88 404"
                  fill="none"
                  stroke="#142318"
                  strokeOpacity="0.1"
                  strokeWidth="1.25"
                />
                {/* Subtle guide dots */}
                {SPINE_NODE_POSITIONS.map((pos, idx) => (
                  <circle
                    key={idx}
                    cx={pos.x}
                    cy={pos.y}
                    r="3.5"
                    fill="#142318"
                    fillOpacity={idx === activePillarIdx ? 0 : 0.25}
                  />
                ))}
                {/* Gliding Active Node */}
                <motion.g
                  animate={{ x: activeNode.x, y: activeNode.y }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <circle r="16" fill="#496B42" fillOpacity="0.16" />
                  <circle r="8.5" fill="#142318" stroke="#F6F7E8" strokeWidth="2.5" />
                </motion.g>
              </svg>
            </div>

            {/* Right: Frosted Botanical Care Card */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-[26px] overflow-hidden border border-[#142318]/12 bg-[#FFFFFF] shadow-[0_18px_40px_-24px_rgba(20,35,24,0.2)]"
                >
                  {/* Dark botanical top banner inside card */}
                  <div className="p-6 sm:p-7 bg-gradient-to-br from-[#233926] via-[#3A593B] to-[#172819] text-[#F6F7E8]">
                    <div className="flex items-center justify-between gap-4 text-xs text-[#D9E89C]">
                      <span>{activeService.category}</span>
                      <span className="font-mono tabular-nums">
                        {activeService.durationMin} min · ${activeService.price}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-normal text-white">
                      {activeService.title}
                    </h3>
                    <ul className="mt-5 space-y-2.5">
                      {activeService.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F6F7E8]/90 leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#D9E89C] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 sm:p-7 space-y-5">
                    <p className="text-sm text-[#142318]/75 leading-relaxed">
                      {activeService.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectServiceAndBook(activeService.id)}
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-full liquid-glass-btn-light text-sm font-semibold cursor-pointer"
                    >
                      <span>Schedule {activeService.shortLabel}</span>
                      <span className="w-7 h-7 rounded-full bg-[#142318] text-[#F6F7E8] flex items-center justify-center">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
