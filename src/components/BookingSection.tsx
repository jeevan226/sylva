import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  MapPin,
  Trash2,
  Video,
} from 'lucide-react';
import {
  BookingRecord,
  ClientIntakeData,
  SessionFormat,
} from '../types/studio';
import { CARE_SERVICES, SPECIALISTS, TIME_SLOTS } from '../data/studioData';

interface BookingSectionProps {
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
  intakeData: ClientIntakeData;
  isIntakeSubmitted: boolean;
  bookings: BookingRecord[];
  onConfirmBooking: (booking: BookingRecord) => void;
  onCancelBooking: (bookingId: string) => void;
}

const WEEKDAY_HEADERS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function formatISO(year: number, monthZeroIdx: number, day: number): string {
  const m = String(monthZeroIdx + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getNextAvailableWeekdayISO(): string {
  const today = new Date();
  const candidate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  while (candidate.getDay() === 0) {
    candidate.setDate(candidate.getDate() + 1);
  }
  return formatISO(
    candidate.getFullYear(),
    candidate.getMonth(),
    candidate.getDate()
  );
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedServiceId,
  onSelectService,
  intakeData,
  isIntakeSubmitted,
  bookings,
  onConfirmBooking,
  onCancelBooking,
}) => {
  const defaultDateISO = useMemo(() => getNextAvailableWeekdayISO(), []);
  const [initialYear, initialMonth] = useMemo(() => {
    const [y, m] = defaultDateISO.split('-').map(Number);
    return [y, m - 1];
  }, [defaultDateISO]);

  const [viewYear, setViewYear] = useState(initialYear);
  const [viewMonth, setViewMonth] = useState(initialMonth);
  const [selectedDateISO, setSelectedDateISO] = useState(defaultDateISO);
  const [selectedSlot, setSelectedSlot] = useState('10:30');
  const [selectedSpecialistId, setSelectedSpecialistId] = useState(
    SPECIALISTS[0].id
  );
  const [format, setFormat] = useState<SessionFormat>(
    intakeData.preferredFormat || 'in-person'
  );
  const [guestName, setGuestName] = useState(intakeData.fullName);
  const [guestEmail, setGuestEmail] = useState(intakeData.email);
  const [bookingError, setBookingError] = useState('');
  const [latestConfirmed, setLatestConfirmed] = useState<BookingRecord | null>(
    null
  );

  useEffect(() => {
    setFormat(intakeData.preferredFormat || 'in-person');
    if (intakeData.fullName) setGuestName(intakeData.fullName);
    if (intakeData.email) setGuestEmail(intakeData.email);
  }, [
    intakeData.preferredFormat,
    intakeData.fullName,
    intakeData.email,
  ]);

  const activeService =
    CARE_SERVICES.find((s) => s.id === selectedServiceId) || CARE_SERVICES[0];
  const activeSpecialist =
    SPECIALISTS.find((sp) => sp.id === selectedSpecialistId) || SPECIALISTS[0];

  const todayStart = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  }, []);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{
      day: number | null;
      iso?: string;
      disabled?: boolean;
    }> = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push({ day: null });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(viewYear, viewMonth, d);
      const isPast = dt.getTime() <= todayStart;
      const isSunday = dt.getDay() === 0;
      cells.push({
        day: d,
        iso: formatISO(viewYear, viewMonth, d),
        disabled: isPast || isSunday,
      });
    }
    return cells;
  }, [viewYear, viewMonth, todayStart]);

  const monthTitle = new Date(viewYear, viewMonth, 1).toLocaleDateString(
    'en-US',
    { month: 'long', year: 'numeric' }
  );

  const handlePrevMonth = () => {
    const now = new Date();
    const minMonth = now.getFullYear() * 12 + now.getMonth();
    const target = viewYear * 12 + viewMonth - 1;
    if (target < minMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isSlotTaken = (slot: string) =>
    bookings.some(
      (b) =>
        b.dateISO === selectedDateISO &&
        b.timeSlot === slot &&
        b.specialistId === selectedSpecialistId
    );

  // If selected slot becomes unavailable, auto-pick first available
  useEffect(() => {
    if (isSlotTaken(selectedSlot)) {
      const nextFree = TIME_SLOTS.find((s) => !isSlotTaken(s));
      if (nextFree) setSelectedSlot(nextFree);
    }
  }, [selectedDateISO, selectedSpecialistId, bookings]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const nameToUse = (isIntakeSubmitted ? intakeData.fullName : guestName).trim();
    const emailToUse = (isIntakeSubmitted ? intakeData.email : guestEmail).trim();

    if (!nameToUse || nameToUse.length < 2) {
      setBookingError('Please enter your full name to confirm the booking.');
      return;
    }
    if (!emailToUse || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailToUse)) {
      setBookingError('Please enter a valid email address for your confirmation.');
      return;
    }
    if (isSlotTaken(selectedSlot)) {
      setBookingError('That time slot is already reserved. Please select another time.');
      return;
    }

    setBookingError('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newBooking: BookingRecord = {
      id: `SYL-${selectedDateISO.slice(0, 4)}-${randomCode}`,
      serviceId: activeService.id,
      serviceTitle: activeService.title,
      specialistId: activeSpecialist.id,
      specialistName: `${activeSpecialist.name}, ${activeSpecialist.credentials}`,
      format,
      dateISO: selectedDateISO,
      timeSlot: selectedSlot,
      clientName: nameToUse,
      clientEmail: emailToUse,
      durationMin: activeService.durationMin,
      price: activeService.price,
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setLatestConfirmed(newBooking);
  };

  const downloadCalendarICS = (booking: BookingRecord) => {
    const [y, m, d] = booking.dateISO.split('-').map(Number);
    const [hh, mm] = booking.timeSlot.split(':').map(Number);
    const start = new Date(y, m - 1, d, hh, mm);
    const end = new Date(start.getTime() + booking.durationMin * 60000);

    const toICSDate = (dt: Date) =>
      dt
        .toISOString()
        .replace(/[-:]/g, '')
        .replace(/\.\d{3}Z$/, 'Z');

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sylva Studio//Booking//EN',
      'BEGIN:VEVENT',
      `UID:${booking.id}@sylva.care`,
      `DTSTAMP:${toICSDate(new Date())}`,
      `DTSTART:${toICSDate(start)}`,
      `DTEND:${toICSDate(end)}`,
      `SUMMARY:${booking.serviceTitle} with ${booking.specialistName}`,
      `DESCRIPTION:Booking Reference: ${booking.id}\\nFormat: ${
        booking.format === 'in-person' ? 'In-Person Sanctuary Studio' : 'Private Video'
      }`,
      `LOCATION:${
        booking.format === 'in-person'
          ? 'Sylva Sanctuary Studio'
          : 'Private Encrypted Video Link'
      }`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${booking.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="booking"
      className="bg-[#F6F7E8] py-16 sm:py-24 px-5 sm:px-8 border-t border-[#142318]/8"
    >
      <div className="max-w-[1220px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-medium text-[#496B42]">
            Session Booking · Live Availability
          </div>
          <h2 className="mt-2 font-display font-normal text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] tracking-tight text-[#142318] [text-wrap:balance]">
            Schedule your session around the way you live.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#142318]/70 leading-relaxed">
            Choose a service, match with a specialist, and reserve a live slot
            in seconds.
          </p>
        </div>

        {/* Atmospheric Rounded Horizon Frame (mirrors Frames 00:20 - 00:32) */}
        <div
          className="rounded-[30px] p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-24px_rgba(20,35,24,0.22)] relative overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 14% 20%, rgba(217, 232, 156, 0.9), transparent 50%), radial-gradient(circle at 86% 78%, rgba(214, 140, 82, 0.55), transparent 52%), linear-gradient(135deg, #527347 0%, #243C28 55%, #16281A 100%)',
          }}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 5 Columns: Service, Specialist & Format Picker */}
            <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
              <div className="rounded-2xl bg-[#F6F7E8]/95 backdrop-blur-md p-5 sm:p-6 text-[#142318] space-y-5">
                <div>
                  <div className="text-xs font-semibold text-[#496B42] mb-3">
                    01. Select Service
                  </div>
                  <div className="space-y-2">
                    {CARE_SERVICES.map((service) => {
                      const active = service.id === activeService.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            onSelectService(service.id);
                            setLatestConfirmed(null);
                          }}
                          className={`w-full text-left px-4 py-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            active
                              ? 'bg-[#142318] text-[#F6F7E8] border-[#142318]'
                              : 'bg-[#FAFBF3] text-[#142318] border-[#142318]/10 hover:bg-[#ECEFD9]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold truncate">
                              {service.title}
                            </div>
                            <div
                              className={`text-xs ${
                                active ? 'text-[#D9E89C]' : 'text-[#142318]/60'
                              }`}
                            >
                              {service.category} · {service.durationMin} min
                            </div>
                          </div>
                          <span className="font-mono text-sm font-semibold tabular-nums shrink-0">
                            ${service.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#142318]/10">
                  <div className="text-xs font-semibold text-[#496B42] mb-3">
                    02. Choose Specialist
                  </div>
                  <div className="space-y-2">
                    {SPECIALISTS.map((sp) => {
                      const active = sp.id === activeSpecialist.id;
                      return (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => {
                            setSelectedSpecialistId(sp.id);
                            setLatestConfirmed(null);
                          }}
                          className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                            active
                              ? 'bg-[#EEF2DB] border-[#2C4E31]'
                              : 'bg-[#FAFBF3] border-[#142318]/10 hover:bg-[#F3F5E4]'
                          }`}
                        >
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
                            style={{
                              backgroundColor: sp.palette.bg,
                              color: sp.palette.text,
                              boxShadow: active
                                ? `0 0 0 2px ${sp.palette.ring}`
                                : undefined,
                            }}
                          >
                            {sp.initials}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold text-[#142318] truncate">
                              {sp.name}, {sp.credentials}
                            </div>
                            <div className="text-xs text-[#142318]/65 truncate">
                              {sp.specialty}
                            </div>
                          </div>
                          {active && (
                            <Check className="w-4 h-4 text-[#2C4E31] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#142318]/10">
                  <div className="text-xs font-semibold text-[#496B42] mb-2.5">
                    03. Session Format
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#EAEED8]">
                    <button
                      type="button"
                      onClick={() => setFormat('in-person')}
                      className={`inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        format === 'in-person'
                          ? 'bg-[#FFFFFF] text-[#142318] shadow-sm'
                          : 'text-[#142318]/70 hover:text-[#142318]'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>In-Person Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat('video')}
                      className={`inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        format === 'video'
                          ? 'bg-[#FFFFFF] text-[#142318] shadow-sm'
                          : 'text-[#142318]/70 hover:text-[#142318]'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Private Video</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Interactive Calendar Grid + Time Slots + Confirmation */}
            <div className="lg:col-span-7 rounded-2xl bg-[#F6F7E8]/95 backdrop-blur-md p-5 sm:p-7 text-[#142318] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {latestConfirmed ? (
                  <motion.div
                    key="booking-confirmed"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="my-auto space-y-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-xs font-semibold text-[#496B42]">
                          Session Confirmed
                        </div>
                        <h3 className="mt-1 font-display text-3xl text-[#142318]">
                          We look forward to seeing you,{' '}
                          {latestConfirmed.clientName.split(' ')[0]}.
                        </h3>
                      </div>
                      <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-[#DCE7BD] text-[#142318] font-semibold tabular-nums shrink-0">
                        {latestConfirmed.id}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#FFFFFF] border border-[#142318]/12 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-xs text-[#142318]/55">Service</div>
                        <div className="mt-0.5 font-semibold text-[#142318]">
                          {latestConfirmed.serviceTitle}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#142318]/55">
                          Specialist
                        </div>
                        <div className="mt-0.5 font-semibold text-[#142318]">
                          {latestConfirmed.specialistName}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#142318]/55">
                          Date & Time
                        </div>
                        <div className="mt-0.5 font-semibold text-[#142318] font-mono tabular-nums">
                          {formatReadableDate(latestConfirmed.dateISO)} ·{' '}
                          {latestConfirmed.timeSlot}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#142318]/55">Format</div>
                        <div className="mt-0.5 font-semibold text-[#142318]">
                          {latestConfirmed.format === 'in-person'
                            ? 'In-Person Sanctuary Studio'
                            : 'Private Encrypted Video'}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => downloadCalendarICS(latestConfirmed)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass-btn-dark text-xs font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Add to Calendar (.ics)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLatestConfirmed(null)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full liquid-glass-btn-light text-xs font-semibold cursor-pointer"
                      >
                        <span>Book Another Session</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleConfirm}
                    noValidate
                    className="space-y-6 flex flex-col justify-between h-full"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Calendar Grid (mirrors 00:21 - 00:22) */}
                      <div className="md:col-span-7 bg-[#FFFFFF] rounded-2xl p-4 sm:p-5 border border-[#142318]/10">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-display text-lg font-medium text-[#142318]">
                            {monthTitle}
                          </h3>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Previous month"
                              onClick={handlePrevMonth}
                              className="w-8 h-8 rounded-full border border-[#142318]/12 flex items-center justify-center hover:bg-[#EEF2DB] transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              aria-label="Next month"
                              onClick={handleNextMonth}
                              className="w-8 h-8 rounded-full border border-[#142318]/12 flex items-center justify-center hover:bg-[#EEF2DB] transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center mb-2">
                          {WEEKDAY_HEADERS.map((wd) => (
                            <div
                              key={wd}
                              className="text-[11px] font-medium text-[#142318]/50 py-1"
                            >
                              {wd}
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1.5">
                          {calendarCells.map((cell, idx) => {
                            if (!cell.day || !cell.iso) {
                              return <div key={`empty-${idx}`} className="h-9" />;
                            }
                            const isSelected = cell.iso === selectedDateISO;
                            return (
                              <button
                                key={cell.iso}
                                type="button"
                                disabled={cell.disabled}
                                onClick={() => setSelectedDateISO(cell.iso!)}
                                className={`h-9 rounded-full text-xs font-mono tabular-nums transition-all flex items-center justify-center ${
                                  cell.disabled
                                    ? 'text-[#142318]/25 cursor-not-allowed'
                                    : isSelected
                                      ? 'bg-[#142318] text-[#F6F7E8] font-semibold shadow-sm cursor-pointer'
                                      : 'bg-[#F4F6E8] text-[#142318] hover:bg-[#DCE7BD] cursor-pointer'
                                }`}
                              >
                                {cell.day}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time Slots */}
                      <div className="md:col-span-5 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#496B42] mb-3">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Available Times</span>
                          </div>
                          <div className="text-xs text-[#142318]/70 mb-3 font-mono tabular-nums">
                            {formatReadableDate(selectedDateISO)}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {TIME_SLOTS.map((slot) => {
                              const taken = isSlotTaken(slot);
                              const active = selectedSlot === slot && !taken;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  disabled={taken}
                                  onClick={() => setSelectedSlot(slot)}
                                  className={`py-2.5 px-3 rounded-xl font-mono text-xs tabular-nums border transition-all ${
                                    taken
                                      ? 'bg-[#ECEEE2] text-[#142318]/30 border-transparent line-through cursor-not-allowed'
                                      : active
                                        ? 'bg-[#142318] text-[#F6F7E8] border-[#142318] font-semibold cursor-pointer'
                                        : 'bg-[#FFFFFF] text-[#142318] border-[#142318]/12 hover:border-[#2C4E31] cursor-pointer'
                                  }`}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#142318]/10 text-xs text-[#142318]/70 space-y-1">
                          <div className="flex justify-between">
                            <span>Duration</span>
                            <span className="font-mono tabular-nums font-medium text-[#142318]">
                              {activeService.durationMin} min
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Session Fee</span>
                            <span className="font-mono tabular-nums font-semibold text-[#142318]">
                              ${activeService.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Client Details Sync / Inline Quick-Fill */}
                    <div className="rounded-2xl bg-[#FFFFFF] border border-[#142318]/10 p-4 sm:p-5">
                      {isIntakeSubmitted ? (
                        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                          <div>
                            <span className="text-[#496B42] font-semibold">
                              Client Intake Linked
                            </span>
                            <div className="mt-0.5 text-sm font-medium text-[#142318]">
                              {intakeData.fullName} · {intakeData.email}
                            </div>
                          </div>
                          <span className="text-[#142318]/60">
                            Baseline & focus areas attached
                          </span>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="booking-name"
                              className="block text-[11px] font-semibold text-[#142318]/75 mb-1"
                            >
                              Your Full Name *
                            </label>
                            <input
                              id="booking-name"
                              type="text"
                              value={guestName}
                              onChange={(e) => {
                                setGuestName(e.target.value);
                                if (bookingError) setBookingError('');
                              }}
                              placeholder="Clara Bennett"
                              className="w-full rounded-xl px-3.5 py-2 text-sm bg-[#FAFBF3] border border-[#142318]/15 focus:border-[#2C4E31] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="booking-email"
                              className="block text-[11px] font-semibold text-[#142318]/75 mb-1"
                            >
                              Confirmation Email *
                            </label>
                            <input
                              id="booking-email"
                              type="email"
                              value={guestEmail}
                              onChange={(e) => {
                                setGuestEmail(e.target.value);
                                if (bookingError) setBookingError('');
                              }}
                              placeholder="clara@domain.com"
                              className="w-full rounded-xl px-3.5 py-2 text-sm bg-[#FAFBF3] border border-[#142318]/15 focus:border-[#2C4E31] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {bookingError && (
                      <p
                        role="alert"
                        className="flex items-center gap-2 text-xs font-medium text-[#B93822]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{bookingError}</span>
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full liquid-glass-btn-dark text-sm font-semibold cursor-pointer"
                    >
                      <CalendarIcon className="w-4 h-4" />
                      <span>
                        Confirm {activeService.shortLabel} ·{' '}
                        {formatReadableDate(selectedDateISO)} at {selectedSlot}
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Upcoming Scheduled Appointments List (if any saved in localStorage) */}
        {bookings.length > 0 && (
          <div className="mt-8 rounded-2xl bg-[#FFFFFF] border border-[#142318]/12 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-xl text-[#142318]">
                Your Scheduled Sessions ({bookings.length})
              </h3>
              <span className="text-xs text-[#142318]/60">
                Saved locally in this browser
              </span>
            </div>
            <div className="divide-y divide-[#142318]/10">
              {bookings.map((bk) => (
                <div
                  key={bk.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <div className="font-semibold text-[#142318]">
                      {bk.serviceTitle}{' '}
                      <span className="font-mono text-xs text-[#496B42] ml-1.5">
                        {bk.id}
                      </span>
                    </div>
                    <div className="text-xs text-[#142318]/70 mt-0.5 font-mono tabular-nums">
                      {formatReadableDate(bk.dateISO)} at {bk.timeSlot} ·{' '}
                      {bk.specialistName} ·{' '}
                      {bk.format === 'in-person' ? 'Studio' : 'Video'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadCalendarICS(bk)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#142318]/15 text-xs font-medium text-[#142318] hover:bg-[#EEF2DB] transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>.ics</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(bk.id)}
                      aria-label={`Cancel booking ${bk.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#B93822]/25 text-xs font-medium text-[#B93822] hover:bg-[#B93822]/8 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
