import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Edit3,
} from 'lucide-react';
import { ClientIntakeData, SessionFormat } from '../types/studio';
import { INTAKE_GOAL_OPTIONS } from '../data/studioData';

interface ClientIntakeSectionProps {
  intakeData: ClientIntakeData;
  isSubmitted: boolean;
  onChangeIntake: (updated: ClientIntakeData) => void;
  onSubmitIntake: (finalData: ClientIntakeData) => void;
  onEditIntake: () => void;
  onProceedToBooking: (recommendedServiceId: string) => void;
}

type IntakeStep = 0 | 1 | 2;

const STEP_LABELS = [
  '01. Personal Profile',
  '02. Rhythm & Baseline',
  '03. Care Preferences',
];

export const ClientIntakeSection: React.FC<ClientIntakeSectionProps> = ({
  intakeData,
  isSubmitted,
  onChangeIntake,
  onSubmitIntake,
  onEditIntake,
  onProceedToBooking,
}) => {
  const [step, setStep] = useState<IntakeStep>(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isSubmitted) {
      setErrors({});
    }
  }, [isSubmitted]);

  const updateField = <K extends keyof ClientIntakeData>(
    key: K,
    value: ClientIntakeData[K]
  ) => {
    onChangeIntake({ ...intakeData, [key]: value });
    if (errors[key as string]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as string];
        return next;
      });
    }
  };

  const toggleGoal = (goal: string) => {
    const exists = intakeData.primaryGoals.includes(goal);
    const updatedGoals = exists
      ? intakeData.primaryGoals.filter((g) => g !== goal)
      : [...intakeData.primaryGoals, goal];
    updateField('primaryGoals', updatedGoals);
  };

  const validateStep = (targetStep: IntakeStep): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 0) {
      if (!intakeData.fullName.trim() || intakeData.fullName.trim().length < 2) {
        nextErrors.fullName = 'Please enter your full name.';
      }
      if (
        !intakeData.email.trim() ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(intakeData.email.trim())
      ) {
        nextErrors.email = 'Please enter a valid email address.';
      }
      if (
        intakeData.phone.trim() &&
        intakeData.phone.replace(/[^\d]/g, '').length < 7
      ) {
        nextErrors.phone = 'Please enter a valid phone number or leave blank.';
      }
    }

    if (targetStep === 1) {
      if (intakeData.primaryGoals.length === 0) {
        nextErrors.primaryGoals = 'Select at least one focus area for your care.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    if (step < 2) {
      setStep((step + 1) as IntakeStep);
    }
  };

  const handleStepTabClick = (targetIdx: IntakeStep) => {
    if (targetIdx > step && !validateStep(step)) return;
    setStep(targetIdx);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(0)) {
      setStep(0);
      return;
    }
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    onSubmitIntake({
      ...intakeData,
      submittedAt: new Date().toISOString(),
    });
  };

  // Compute recommended service dynamically based on client baseline
  const recommendedServiceId =
    intakeData.sleepQuality <= 4 ||
    intakeData.primaryGoals.includes('Sleep Continuity')
      ? 'sleep-recovery'
      : intakeData.stressLevel >= 7
        ? 'somatic-assessment'
        : intakeData.primaryGoals.includes('Focus & Cognitive Clarity')
          ? 'breathwork-clarity'
          : 'integrative-coaching';

  const recommendedLabel =
    recommendedServiceId === 'sleep-recovery'
      ? 'Deep Sleep & Recovery Reset'
      : recommendedServiceId === 'somatic-assessment'
        ? 'Initial Somatic Assessment'
        : recommendedServiceId === 'breathwork-clarity'
          ? 'Mindful Breathwork & Focus'
          : 'Clarity & Integrative Coaching';

  // Visual metrics for live Mood & Sleep bento cards
  const calmIndex = Math.max(12, Math.min(96, (11 - intakeData.stressLevel) * 9 + 6));
  const sleepReadiness = Math.max(14, Math.min(98, intakeData.sleepQuality * 9 + 8));
  const circleCircumference = 2 * Math.PI * 46;
  const circleOffset =
    circleCircumference - (calmIndex / 100) * circleCircumference;

  return (
    <section
      id="intake"
      className="bg-[#F6F7E8] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#142318]/8"
    >
      <div className="max-w-[1220px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-[#496B42]">
              Client Intake · Personal Calibration
            </div>
            <h2 className="mt-2 font-display font-normal text-[clamp(2rem,3.5vw,3.1rem)] leading-[1.1] tracking-tight text-[#142318] [text-wrap:balance]">
              Tell us how your mind and body have been feeling.
            </h2>
          </div>
          <p className="text-sm text-[#142318]/70 max-w-sm leading-relaxed">
            Your intake details stay saved on this device and synchronize
            directly with your session booking below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Guided Intake Form OR Confirmed Summary Card */}
          <div className="lg:col-span-7 rounded-[28px] bg-[#FFFFFF] border border-[#142318]/12 p-6 sm:p-9 shadow-[0_14px_38px_-24px_rgba(20,35,24,0.16)] flex flex-col justify-between">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 my-auto"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#DCE7BD] text-[#142318] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#496B42]">
                        Intake Profile Saved
                      </div>
                      <h3 className="font-display text-2xl text-[#142318]">
                        Welcome, {intakeData.fullName}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onEditIntake}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass-btn-light text-xs font-medium cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Details</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#142318]/10 text-sm">
                  <div>
                    <div className="text-xs text-[#142318]/55">Contact</div>
                    <div className="mt-1 font-medium text-[#142318]">
                      {intakeData.email}
                    </div>
                    {intakeData.phone && (
                      <div className="text-xs text-[#142318]/70 font-mono tabular-nums mt-0.5">
                        {intakeData.phone}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-[#142318]/55">
                      Format & Rhythm
                    </div>
                    <div className="mt-1 font-medium text-[#142318] capitalize">
                      {intakeData.preferredFormat === 'in-person'
                        ? 'In-Person Studio'
                        : 'Private Video'}{' '}
                      · Peak {intakeData.energyRhythm}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <div className="text-xs text-[#142318]/55">Focus Areas</div>
                    <div className="mt-1 text-sm text-[#142318]">
                      {intakeData.primaryGoals.join(' · ')}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#EEF2DB] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#496B42]">
                      Recommended First Session
                    </div>
                    <div className="mt-0.5 text-base font-semibold text-[#142318]">
                      {recommendedLabel}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onProceedToBooking(recommendedServiceId)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full liquid-glass-btn-dark text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Recommended Session</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleFinalSubmit} noValidate className="flex flex-col h-full justify-between">
                <div>
                  {/* Step Selector Tabs */}
                  <div
                    className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#F2F4E3] mb-7"
                    role="tablist"
                    aria-label="Client intake steps"
                  >
                    {STEP_LABELS.map((label, idx) => {
                      const active = step === idx;
                      return (
                        <button
                          key={label}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleStepTabClick(idx as IntakeStep)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-semibold transition-all truncate cursor-pointer ${
                            active
                              ? 'bg-[#FFFFFF] text-[#142318] shadow-sm'
                              : 'text-[#142318]/60 hover:text-[#142318]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div
                        key="step-0"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="intake-fullname"
                              className="block text-xs font-semibold text-[#142318]/80 mb-1.5"
                            >
                              Full Name *
                            </label>
                            <input
                              id="intake-fullname"
                              type="text"
                              value={intakeData.fullName}
                              onChange={(e) =>
                                updateField('fullName', e.target.value)
                              }
                              placeholder="e.g. Clara Bennett"
                              className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FAFBF3] border transition-colors focus:outline-none focus:bg-white ${
                                errors.fullName
                                  ? 'border-[#B93822]'
                                  : 'border-[#142318]/15 focus:border-[#2C4E31]'
                              }`}
                            />
                            {errors.fullName && (
                              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93822]">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.fullName}</span>
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="intake-email"
                              className="block text-xs font-semibold text-[#142318]/80 mb-1.5"
                            >
                              Email Address *
                            </label>
                            <input
                              id="intake-email"
                              type="email"
                              value={intakeData.email}
                              onChange={(e) =>
                                updateField('email', e.target.value)
                              }
                              placeholder="clara@domain.com"
                              className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FAFBF3] border transition-colors focus:outline-none focus:bg-white ${
                                errors.email
                                  ? 'border-[#B93822]'
                                  : 'border-[#142318]/15 focus:border-[#2C4E31]'
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93822]">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.email}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="intake-phone"
                              className="block text-xs font-semibold text-[#142318]/80 mb-1.5"
                            >
                              Phone Number (Optional)
                            </label>
                            <input
                              id="intake-phone"
                              type="tel"
                              value={intakeData.phone}
                              onChange={(e) =>
                                updateField('phone', e.target.value)
                              }
                              placeholder="+1 (555) 234-8910"
                              className={`w-full rounded-xl px-4 py-3 text-sm bg-[#FAFBF3] border transition-colors focus:outline-none focus:bg-white font-mono tabular-nums ${
                                errors.phone
                                  ? 'border-[#B93822]'
                                  : 'border-[#142318]/15 focus:border-[#2C4E31]'
                              }`}
                            />
                            {errors.phone && (
                              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B93822]">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>{errors.phone}</span>
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="intake-age"
                              className="block text-xs font-semibold text-[#142318]/80 mb-1.5"
                            >
                              Age Bracket
                            </label>
                            <select
                              id="intake-age"
                              value={intakeData.ageBracket}
                              onChange={(e) =>
                                updateField('ageBracket', e.target.value)
                              }
                              className="w-full rounded-xl px-4 py-3 text-sm bg-[#FAFBF3] border border-[#142318]/15 focus:border-[#2C4E31] focus:outline-none focus:bg-white"
                            >
                              <option value="18-24">18–24</option>
                              <option value="25-34">25–34</option>
                              <option value="35-44">35–44</option>
                              <option value="45-54">45–54</option>
                              <option value="55+">55+</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <div className="block text-xs font-semibold text-[#142318]/80 mb-2">
                            Preferred Follow-Up Channel
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {(
                              [
                                { id: 'email', label: 'Email' },
                                { id: 'phone', label: 'Phone Call' },
                                { id: 'video-intro', label: '10m Video Intro' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() =>
                                  updateField('preferredContact', opt.id)
                                }
                                className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                                  intakeData.preferredContact === opt.id
                                    ? 'bg-[#142318] text-[#F6F7E8] border-[#142318]'
                                    : 'bg-[#FAFBF3] text-[#142318]/80 border-[#142318]/12 hover:bg-[#EEF2DB]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-[#142318]/80">
                              Primary Focus Areas *
                            </span>
                            <span className="text-xs text-[#142318]/55">
                              Select all that apply
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {INTAKE_GOAL_OPTIONS.map((goal) => {
                              const selected =
                                intakeData.primaryGoals.includes(goal);
                              return (
                                <button
                                  key={goal}
                                  type="button"
                                  onClick={() => toggleGoal(goal)}
                                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer text-left ${
                                    selected
                                      ? 'bg-[#213825] text-[#F6F7E8] border-[#213825]'
                                      : 'bg-[#FAFBF3] text-[#142318] border-[#142318]/12 hover:bg-[#EEF2DB]'
                                  }`}
                                >
                                  <span>{goal}</span>
                                  {selected && (
                                    <Check className="w-3.5 h-3.5 text-[#D9E89C] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          {errors.primaryGoals && (
                            <p className="mt-2 flex items-center gap-1.5 text-xs text-[#B93822]">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.primaryGoals}</span>
                            </p>
                          )}
                        </div>

                        {/* Interactive Sliders synced to Right Bento Visualizer */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                          <div className="p-4 rounded-2xl bg-[#FAFBF3] border border-[#142318]/10">
                            <div className="flex items-center justify-between text-xs mb-3">
                              <label
                                htmlFor="stress-slider"
                                className="font-semibold text-[#142318]"
                              >
                                Current Stress Load
                              </label>
                              <span className="font-mono font-semibold text-[#496B42] tabular-nums">
                                {intakeData.stressLevel} / 10
                              </span>
                            </div>
                            <input
                              id="stress-slider"
                              type="range"
                              min={1}
                              max={10}
                              value={intakeData.stressLevel}
                              onChange={(e) =>
                                updateField(
                                  'stressLevel',
                                  Number(e.target.value)
                                )
                              }
                              className="w-full sylva-slider bg-[#DDE3C1]"
                            />
                            <div className="flex justify-between text-[11px] text-[#142318]/50 mt-2">
                              <span>Steady</span>
                              <span>Overloaded</span>
                            </div>
                          </div>

                          <div className="p-4 rounded-2xl bg-[#FAFBF3] border border-[#142318]/10">
                            <div className="flex items-center justify-between text-xs mb-3">
                              <label
                                htmlFor="sleep-slider"
                                className="font-semibold text-[#142318]"
                              >
                                Sleep Restfulness
                              </label>
                              <span className="font-mono font-semibold text-[#B86A3B] tabular-nums">
                                {intakeData.sleepQuality} / 10
                              </span>
                            </div>
                            <input
                              id="sleep-slider"
                              type="range"
                              min={1}
                              max={10}
                              value={intakeData.sleepQuality}
                              onChange={(e) =>
                                updateField(
                                  'sleepQuality',
                                  Number(e.target.value)
                                )
                              }
                              className="w-full sylva-slider bg-[#EBD7C5]"
                            />
                            <div className="flex justify-between text-[11px] text-[#142318]/50 mt-2">
                              <span>Fragmented</span>
                              <span>Deeply Rested</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-xs font-semibold text-[#142318]/80 mb-2">
                            When do you feel most mentally clear?
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {(
                              [
                                { id: 'morning', label: 'Morning' },
                                { id: 'midday', label: 'Midday' },
                                { id: 'evening', label: 'Evening' },
                              ] as const
                            ).map((rhythm) => (
                              <button
                                key={rhythm.id}
                                type="button"
                                onClick={() =>
                                  updateField('energyRhythm', rhythm.id)
                                }
                                className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                                  intakeData.energyRhythm === rhythm.id
                                    ? 'bg-[#142318] text-[#F6F7E8] border-[#142318]'
                                    : 'bg-[#FAFBF3] text-[#142318]/80 border-[#142318]/12 hover:bg-[#EEF2DB]'
                                }`}
                              >
                                {rhythm.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 8 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs font-semibold text-[#142318]/80 mb-2">
                              Care Background
                            </div>
                            <div className="space-y-2">
                              {(
                                [
                                  {
                                    id: 'first-time',
                                    label: 'First time in somatic care',
                                  },
                                  {
                                    id: 'returning',
                                    label: 'Returning after a break',
                                  },
                                  {
                                    id: 'transitioning',
                                    label: 'Transitioning from another clinic',
                                  },
                                ] as const
                              ).map((exp) => (
                                <button
                                  key={exp.id}
                                  type="button"
                                  onClick={() =>
                                    updateField('priorExperience', exp.id)
                                  }
                                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                                    intakeData.priorExperience === exp.id
                                      ? 'bg-[#142318] text-[#F6F7E8] border-[#142318]'
                                      : 'bg-[#FAFBF3] text-[#142318]/80 border-[#142318]/12 hover:bg-[#EEF2DB]'
                                  }`}
                                >
                                  {exp.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="text-xs font-semibold text-[#142318]/80 mb-2">
                              Preferred Session Setting
                            </div>
                            <div className="space-y-2">
                              {(
                                [
                                  {
                                    id: 'in-person' as SessionFormat,
                                    label: 'In-Person Sanctuary Studio',
                                  },
                                  {
                                    id: 'video' as SessionFormat,
                                    label: 'Private Encrypted Video',
                                  },
                                ] as const
                              ).map((fmt) => (
                                <button
                                  key={fmt.id}
                                  type="button"
                                  onClick={() =>
                                    updateField('preferredFormat', fmt.id)
                                  }
                                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                                    intakeData.preferredFormat === fmt.id
                                      ? 'bg-[#142318] text-[#F6F7E8] border-[#142318]'
                                      : 'bg-[#FAFBF3] text-[#142318]/80 border-[#142318]/12 hover:bg-[#EEF2DB]'
                                  }`}
                                >
                                  {fmt.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="intake-notes"
                            className="block text-xs font-semibold text-[#142318]/80 mb-1.5"
                          >
                            Anything else you would like your specialist to know?
                          </label>
                          <textarea
                            id="intake-notes"
                            rows={3}
                            value={intakeData.notes}
                            onChange={(e) => updateField('notes', e.target.value)}
                            placeholder="Share triggers, accessibility needs, or gentle pacing preferences..."
                            className="w-full rounded-xl px-4 py-3 text-sm bg-[#FAFBF3] border border-[#142318]/15 focus:border-[#2C4E31] focus:outline-none focus:bg-white resize-none"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Form Footer Controls */}
                <div className="mt-8 pt-5 border-t border-[#142318]/10 flex items-center justify-between gap-4">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep((step - 1) as IntakeStep)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-[#142318]/80 hover:bg-[#EEF2DB] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[#142318]/55">
                      Step {step + 1} of 3
                    </span>
                  )}

                  {step < 2 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full liquid-glass-btn-dark text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full liquid-glass-btn-dark text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <span>Save Client Intake</span>
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Live Interactive Mood & Sleep Bento Cards (mirrors 00:14 - 00:16) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Top Bento: Live Stress / Mood Dial */}
            <div className="rounded-[26px] bg-[#FFFFFF] border border-[#142318]/12 p-6 sm:p-7 flex items-center justify-between gap-6 flex-1">
              <div className="space-y-2 min-w-0">
                <div className="text-xs font-medium text-[#496B42]">
                  Live Intake Snapshot
                </div>
                <div className="font-display text-3xl sm:text-4xl text-[#142318] tabular-nums">
                  {calmIndex}% calm reserve
                </div>
                <p className="text-xs sm:text-sm text-[#142318]/70 leading-relaxed">
                  Stress Load {intakeData.stressLevel}/10 · Peak{' '}
                  {intakeData.energyRhythm} clarity
                </p>
                <div className="pt-1 text-xs text-[#142318]/60 truncate">
                  {intakeData.primaryGoals.length > 0
                    ? intakeData.primaryGoals.slice(0, 2).join(' · ')
                    : 'Select goals in Step 02'}
                </div>
              </div>

              {/* Animated SVG Mood Ring */}
              <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    fill="none"
                    stroke="#E7EAD5"
                    strokeWidth="9"
                  />
                  <motion.circle
                    cx="56"
                    cy="56"
                    r="46"
                    fill="none"
                    stroke="#6F9154"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circleCircumference}
                    animate={{ strokeDashoffset: circleOffset }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono text-sm font-semibold text-[#142318] tabular-nums">
                    {calmIndex}%
                  </span>
                  <span className="text-[10px] text-[#142318]/55">Balance</span>
                </div>
              </div>
            </div>

            {/* Bottom Bento: Sleep & Recovery Trajectory */}
            <div className="rounded-[26px] bg-[#FFFFFF] border border-[#142318]/12 p-6 sm:p-7 flex flex-col justify-between flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-[#B86A3B]">
                    Restfulness & Recovery Match
                  </div>
                  <div className="mt-1 font-display text-2xl sm:text-3xl text-[#142318] tabular-nums">
                    {sleepReadiness}% baseline
                  </div>
                </div>
                <span className="text-xs font-mono text-[#142318]/65 tabular-nums">
                  Sleep {intakeData.sleepQuality}/10
                </span>
              </div>

              <div className="my-4">
                <svg
                  viewBox="0 0 360 95"
                  className="w-full h-24 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="sleepBentoGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#84A262" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#84A262" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {(() => {
                    const yStart = 82 - intakeData.sleepQuality * 4.5;
                    const yMid = Math.max(16, yStart - 18);
                    const yEnd = Math.max(10, yMid - 14);
                    const areaPath = `M 0 ${yStart} C 110 ${yStart - 6}, 210 ${yMid}, 360 ${yEnd} L 360 92 L 0 92 Z`;
                    const linePath = `M 0 ${yStart} C 110 ${yStart - 6}, 210 ${yMid}, 360 ${yEnd}`;
                    return (
                      <>
                        <path d={areaPath} fill="url(#sleepBentoGrad)" />
                        <path
                          d={linePath}
                          fill="none"
                          stroke="#496B42"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="360"
                          cy={yEnd}
                          r="4.5"
                          fill="#142318"
                          stroke="#F6F7E8"
                          strokeWidth="2"
                        />
                      </>
                    );
                  })()}
                </svg>
              </div>

              <div className="pt-3 border-t border-[#142318]/10 flex items-center justify-between gap-3 text-xs">
                <span className="text-[#142318]/65">Suggested Session</span>
                <span className="font-semibold text-[#142318] truncate">
                  {recommendedLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
