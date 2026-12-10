/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CarePillarsSection } from './components/CarePillarsSection';
import { ClientIntakeSection } from './components/ClientIntakeSection';
import { BookingSection } from './components/BookingSection';
import { StoriesAndFooter } from './components/StoriesAndFooter';
import { BookingRecord, ClientIntakeData } from './types/studio';
import { CARE_SERVICES } from './data/studioData';

const INTAKE_STORAGE_KEY = 'sylva_intake_profile_v1';
const BOOKINGS_STORAGE_KEY = 'sylva_bookings_v1';

const DEFAULT_INTAKE: ClientIntakeData = {
  fullName: '',
  email: '',
  phone: '',
  preferredContact: 'email',
  ageBracket: '25-34',
  primaryGoals: ['Stress & Burnout Relief'],
  stressLevel: 6,
  sleepQuality: 6,
  energyRhythm: 'morning',
  priorExperience: 'first-time',
  preferredFormat: 'in-person',
  notes: '',
};

export default function App() {
  const [intakeData, setIntakeData] = useState<ClientIntakeData>(() => {
    try {
      const raw = window.localStorage.getItem(INTAKE_STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_INTAKE, ...JSON.parse(raw) };
      }
    } catch {
      // Fallback to default intake if storage unavailable
    }
    return DEFAULT_INTAKE;
  });

  const [isIntakeSubmitted, setIsIntakeSubmitted] = useState<boolean>(() => {
    try {
      const raw = window.localStorage.getItem(INTAKE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ClientIntakeData;
        return Boolean(parsed.submittedAt && parsed.fullName && parsed.email);
      }
    } catch {
      return false;
    }
    return false;
  });

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as BookingRecord[];
      }
    } catch {
      // Ignore storage error
    }
    return [];
  });

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CARE_SERVICES[0].id
  );
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 3400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickStartEmail = (email: string) => {
    const updated: ClientIntakeData = {
      ...intakeData,
      email,
    };
    setIntakeData(updated);
    setIsIntakeSubmitted(false);
    setToastMessage('Email added to your client intake below.');
    scrollToSection('intake');
  };

  const handleSelectServiceAndBook = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('booking');
  };

  const handleApplyFocusToIntake = (
    goalTag: string,
    recommendedServiceId: string
  ) => {
    const hasGoal = intakeData.primaryGoals.includes(goalTag);
    const updatedGoals = hasGoal
      ? intakeData.primaryGoals
      : [...intakeData.primaryGoals, goalTag];

    setIntakeData({
      ...intakeData,
      primaryGoals: updatedGoals,
    });
    setIsIntakeSubmitted(false);
    setSelectedServiceId(recommendedServiceId);
    setToastMessage(`Added "${goalTag}" to your client intake.`);
    scrollToSection('intake');
  };

  const handleSubmitIntake = (finalData: ClientIntakeData) => {
    setIntakeData(finalData);
    setIsIntakeSubmitted(true);
    try {
      window.localStorage.setItem(
        INTAKE_STORAGE_KEY,
        JSON.stringify(finalData)
      );
    } catch {
      // Ignore quota issues
    }
    setToastMessage('Client intake saved and linked to booking.');
  };

  const handleProceedToBooking = (recommendedServiceId: string) => {
    setSelectedServiceId(recommendedServiceId);
    scrollToSection('booking');
  };

  const handleConfirmBooking = (newBooking: BookingRecord) => {
    const nextBookings = [newBooking, ...bookings];
    setBookings(nextBookings);
    try {
      window.localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify(nextBookings)
      );
    } catch {
      // Ignore quota issues
    }
    setToastMessage(`Session ${newBooking.id} confirmed.`);
  };

  const handleCancelBooking = (bookingId: string) => {
    const nextBookings = bookings.filter((b) => b.id !== bookingId);
    setBookings(nextBookings);
    try {
      window.localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify(nextBookings)
      );
    } catch {
      // Ignore quota issues
    }
    setToastMessage(`Session ${bookingId} cancelled.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7E8] text-[#142318]">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          initialEmail={intakeData.email}
          onQuickStartEmail={handleQuickStartEmail}
          onSelectServiceAndBook={handleSelectServiceAndBook}
        />

        <CarePillarsSection
          onApplyFocusToIntake={handleApplyFocusToIntake}
          onSelectServiceAndBook={handleSelectServiceAndBook}
        />

        <ClientIntakeSection
          intakeData={intakeData}
          isSubmitted={isIntakeSubmitted}
          onChangeIntake={setIntakeData}
          onSubmitIntake={handleSubmitIntake}
          onEditIntake={() => setIsIntakeSubmitted(false)}
          onProceedToBooking={handleProceedToBooking}
        />

        <BookingSection
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          intakeData={intakeData}
          isIntakeSubmitted={isIntakeSubmitted}
          bookings={bookings}
          onConfirmBooking={handleConfirmBooking}
          onCancelBooking={handleCancelBooking}
        />

        <StoriesAndFooter onNavigate={scrollToSection} />
      </main>

      {/* Non-blocking Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#142318] text-[#F6F7E8] text-xs font-medium shadow-lg border border-[#F6F7E8]/15"
          >
            <Check className="w-4 h-4 text-[#D9E89C] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
