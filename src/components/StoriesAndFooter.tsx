import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIAL_STORIES } from '../data/studioData';

interface StoriesAndFooterProps {
  onNavigate: (sectionId: string) => void;
}

export const StoriesAndFooter: React.FC<StoriesAndFooterProps> = ({
  onNavigate,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const story = TESTIMONIAL_STORIES[activeIdx] || TESTIMONIAL_STORIES[0];

  const handlePrev = () => {
    setActiveIdx(
      (prev) => (prev - 1 + TESTIMONIAL_STORIES.length) % TESTIMONIAL_STORIES.length
    );
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIAL_STORIES.length);
  };

  const cardBackground =
    story.tone === 'amber'
      ? 'linear-gradient(135deg, #E2B887 0%, #B86D3B 100%)'
      : story.tone === 'forest'
        ? 'linear-gradient(135deg, #355239 0%, #16291A 100%)'
        : 'linear-gradient(135deg, #A9C28E 0%, #587849 100%)';

  return (
    <>
      {/* Split Testimonial Carousel (mirrors Frames 00:38 - 00:44) */}
      <section className="bg-[#ECEFD9] py-20 px-5 sm:px-8 border-t border-[#142318]/8">
        <div className="max-w-[1220px] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-display font-normal text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.1] tracking-tight text-[#142318] [text-wrap:balance]">
              Real stories. Real calm.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#142318]/70">
              How clients use Sylva intake and structured sessions in daily
              life.
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              <div
                className="lg:col-span-8 rounded-[26px] p-8 sm:p-11 text-[#F6F7E8] flex flex-col justify-between min-h-[290px]"
                style={{ background: cardBackground }}
              >
                <div className="font-display text-4xl leading-none opacity-65">
                  “
                </div>
                <p className="my-6 text-lg sm:text-2xl font-normal leading-relaxed text-white">
                  {story.quote}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/20 text-xs sm:text-sm">
                  <div>
                    <span className="font-semibold text-white">
                      {story.author}
                    </span>
                    <span className="mx-2 opacity-60" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-white/85">{story.role}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-[26px] bg-[#FFFFFF] border border-[#142318]/12 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#142318] text-[#D9E89C] flex items-center justify-center font-display text-xl">
                    {story.indexLabel}
                  </div>
                  <div className="mt-6 text-xs font-medium text-[#496B42]">
                    Measured Outcome
                  </div>
                  <p className="mt-2 font-display text-xl sm:text-2xl text-[#142318] leading-snug">
                    {story.outcome}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#142318]/10 flex items-center justify-between text-xs text-[#142318]/65">
                  <span>Verified Client Story</span>
                  <span className="font-mono tabular-nums">
                    {story.indexLabel} / 0{TESTIMONIAL_STORIES.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {TESTIMONIAL_STORIES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`font-mono text-xs tabular-nums px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#142318] text-[#F6F7E8] font-semibold'
                        : 'text-[#142318]/55 hover:text-[#142318]'
                    }`}
                  >
                    {item.indexLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous client story"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full liquid-glass-btn-light flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next client story"
                onClick={handleNext}
                className="w-10 h-10 rounded-full liquid-glass-btn-light flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sunset Horizon CTA + Dark Forest Footer (mirrors Frames 00:50 - 00:56) */}
      <footer className="botanical-horizon-cream-to-dark text-[#F6F7E8]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 pt-28 pb-16 text-center">
          <h2 className="font-display font-normal text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight text-white max-w-2xl mx-auto [text-wrap:balance]">
            Experience quieter, grounded care with Sylva.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F6F7E8]/85 max-w-md mx-auto leading-relaxed">
            Begin with your personal intake or reserve your first clinical
            session directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('intake')}
              className="px-6 py-3 rounded-full liquid-glass-btn-light text-sm font-semibold cursor-pointer"
            >
              Complete Client Intake
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="px-6 py-3 rounded-full liquid-glass-btn-tint text-sm font-semibold cursor-pointer"
            >
              Schedule a Session
            </button>
          </div>
        </div>

        <div className="border-t border-[#F6F7E8]/12 bg-[#102315]">
          <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="font-display text-2xl text-white">Sylva</div>
              <p className="text-sm text-[#F6F7E8]/70 max-w-xs leading-relaxed">
                Restorative somatic therapy, guided breathwork, and structured
                care—available in-studio and via private video.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <div className="text-xs font-medium text-[#D9E89C] mb-3">
                Navigation
              </div>
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="block text-[#F6F7E8]/75 hover:text-white transition-colors cursor-pointer"
              >
                Introduction
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pillars')}
                className="block text-[#F6F7E8]/75 hover:text-white transition-colors cursor-pointer"
              >
                Care Pillars
              </button>
              <button
                type="button"
                onClick={() => onNavigate('intake')}
                className="block text-[#F6F7E8]/75 hover:text-white transition-colors cursor-pointer"
              >
                Client Intake
              </button>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="block text-[#F6F7E8]/75 hover:text-white transition-colors cursor-pointer"
              >
                Book Session
              </button>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <div className="text-xs font-medium text-[#D9E89C] mb-3">
                Studio Contact
              </div>
              <div className="text-[#F6F7E8]/85">care@sylva.studio</div>
              <div className="text-[#F6F7E8]/70 font-mono text-xs tabular-nums">
                +1 (415) 890-4210
              </div>
              <div className="text-[#F6F7E8]/60 text-xs pt-1">
                420 Laurel Terrace, Suite 300 · San Francisco & Remote
              </div>
            </div>
          </div>

          <div className="max-w-[1220px] mx-auto px-5 sm:px-8 py-5 border-t border-[#F6F7E8]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F6F7E8]/55">
            <span>© 2026 Sylva Studio. All rights reserved.</span>
            <span>Confidential Intake & Appointment Scheduling</span>
          </div>
        </div>
      </footer>
    </>
  );
};
