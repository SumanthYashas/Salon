'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Plus, Trash2, X } from 'lucide-react';
import { EclipzLogo } from '@/components/EclipzLogo';
import { SALON_INFO, SALON_SERVICES } from '@/lib/salon-data';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceIds: string[];
  onToggleServiceId: (id: string) => void;
  onClearServices: () => void;
}

const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:00 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
  '7:30 PM',
];

export function BookingDrawer({
  isOpen,
  onClose,
  selectedServiceIds,
  onToggleServiceId,
  onClearServices,
}: BookingDrawerProps) {
  const [guestType, setGuestType] = useState<'Women' | 'Men' | 'Family / Couple'>('Women');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('4:30 PM');
  const [notes, setNotes] = useState('');
  const [quickAddFilter, setQuickAddFilter] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectedServices = useMemo(
    () => SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const quickPickServices = useMemo(() => {
    const q = quickAddFilter.trim().toLowerCase();
    return SALON_SERVICES.filter(
      (s) =>
        s.id !== 'online-booking' &&
        (!q || s.name.toLowerCase().includes(q))
    );
  }, [quickAddFilter]);

  const whatsappUrl = useMemo(() => {
    const serviceNames =
      selectedServices.length > 0
        ? selectedServices.map((s) => s.name).join(', ')
        : 'Salon / Spa Consultation';
    const text = [
      `Hi Eclipz Family Salon & Spa, I would like to book an appointment (${guestType}).`,
      fullName.trim() ? `Name: ${fullName.trim()}` : null,
      `Date & Time: ${preferredDate} at ${timeSlot}`,
      `Services: ${serviceNames}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `${SALON_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  }, [guestType, fullName, preferredDate, timeSlot, selectedServices, notes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg('Please enter your name so our reception team can reserve your chair.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number for appointment confirmation.');
      return;
    }

    if (selectedServices.length === 0) {
      setErrorMsg('Select at least one salon or spa service below.');
      return;
    }

    const bookingCode = `ECL-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(bookingCode);
  };

  const resetForm = () => {
    setConfirmedRef(null);
    setErrorMsg(null);
    setFullName('');
    setPhone('');
    setNotes('');
    onClearServices();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0A]/60 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white text-[#0A0A0A] shadow-2xl border-l border-slate-200 sm:rounded-l-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-white">
              <div className="flex items-center gap-3">
                <EclipzLogo variant="dark" showSubtitle={false} className="h-7 w-auto" />
                <span className="text-xs text-slate-500">Online Salon Booking</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#0A0A0A] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 bg-slate-50/40">
              {confirmedRef ? (
                <div className="py-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0A0A] text-[#38BDF8] mb-5">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2
                    id="booking-drawer-title"
                    className="font-display font-bold text-2xl text-[#0A0A0A]"
                  >
                    Appointment Request Received
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-[#0A0A0A]">{fullName}</span>. Your
                    request <span className="font-semibold tabular-nums">{confirmedRef}</span> for{' '}
                    <span className="font-semibold text-[#0A0A0A]">
                      {preferredDate} at {timeSlot}
                    </span>{' '}
                    is logged for our Doddathoguru studio.
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Guest Preference</span>
                      <span className="font-medium">{guestType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Contact Number</span>
                      <span className="font-medium tabular-nums">{phone}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <span className="text-xs text-slate-500 block mb-2">
                        Selected Services ({selectedServices.length})
                      </span>
                      <ul className="space-y-1.5">
                        {selectedServices.map((s) => (
                          <li key={s.id} className="flex justify-between text-xs">
                            <span>{s.name}</span>
                            <span className="tabular-nums font-medium">{s.startingPrice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-5 text-xs text-slate-600 leading-relaxed">
                    Need immediate priority confirmation or bridal consultation? Call our desk
                    directly at{' '}
                    <a
                      href={SALON_INFO.phoneHref}
                      className="font-semibold text-[#0284C7] underline tabular-nums"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                    .
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0A0A0A] text-white text-xs font-medium hover:bg-[#18181B] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={SALON_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                      Call Salon Desk
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2
                      id="booking-drawer-title"
                      className="font-display font-bold text-2xl text-[#0A0A0A] tracking-tight"
                    >
                      Book Your Salon &amp; Spa Visit
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      MSRK Complex, Doddathoguru, Electronic City Phase I · {SALON_INFO.hoursSummary}
                    </p>
                  </div>

                  {/* Guest Type */}
                  <div>
                    <label className="block text-xs font-medium text-[#0A0A0A] mb-2">
                      Appointment For
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Women', 'Men', 'Family / Couple'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGuestType(option)}
                          className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                            guestType === option
                              ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#0A0A0A]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Selected Services Summary + Picker */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-medium text-[#0A0A0A]">
                        Selected Treatments ({selectedServices.length})
                      </label>
                      {selectedServices.length > 0 && (
                        <button
                          type="button"
                          onClick={onClearServices}
                          className="text-xs text-slate-500 hover:text-[#0A0A0A] underline cursor-pointer"
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    {selectedServices.length > 0 && (
                      <div className="mb-3 space-y-1.5 rounded-xl bg-white border border-slate-200 p-3">
                        {selectedServices.map((s) => (
                          <div
                            key={s.id}
                            className="flex items-center justify-between text-xs py-1"
                          >
                            <span className="font-medium text-[#0A0A0A]">
                              {s.name}{' '}
                              <span className="text-slate-500 font-normal tabular-nums">
                                ({s.startingPrice})
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleServiceId(s.id)}
                              aria-label={`Remove ${s.name}`}
                              className="p-1 text-slate-400 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <input
                      type="text"
                      value={quickAddFilter}
                      onChange={(e) => setQuickAddFilter(e.target.value)}
                      placeholder="Filter services (e.g. Haircut, Facial, Mehandi, Nails)..."
                      aria-label="Filter treatments to add"
                      className="w-full h-10 px-3 mb-2 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0284C7]"
                    />

                    <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
                      {quickPickServices.map((service) => {
                        const checked = selectedServiceIds.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => onToggleServiceId(service.id)}
                            className={`w-full flex items-center justify-between px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                              checked ? 'bg-[#F0F9FF] font-medium' : 'hover:bg-slate-50'
                            }`}
                          >
                            <span>
                              {service.name}{' '}
                              <span className="text-slate-500 font-normal">
                                · {service.audience}
                              </span>
                            </span>
                            <span className="inline-flex items-center gap-2 tabular-nums shrink-0">
                              <span>{service.startingPrice}</span>
                              {checked ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#0284C7]" />
                              ) : (
                                <Plus className="h-3.5 w-3.5 text-slate-400" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] mb-1.5"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#0284C7]" />
                        Preferred Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg bg-white border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#0284C7]"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] mb-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#0284C7]" />
                        Preferred Time
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        aria-label="Preferred Time Slot"
                        className="w-full h-11 px-3 rounded-lg bg-white border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#0284C7]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#0A0A0A] mb-1.5"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        required
                        className="w-full h-11 px-3 rounded-lg bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0284C7]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#0A0A0A] mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 96866 66677"
                        required
                        className="w-full h-11 px-3 rounded-lg bg-white border border-slate-200 text-sm tabular-nums focus:outline-none focus:border-[#0284C7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#0A0A0A] mb-1.5"
                    >
                      Stylist or Treatment Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred stylist (Wasim, Bhagwati, Ajay), bridal trial date..."
                      className="w-full p-3 rounded-lg bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0284C7]"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col gap-2.5">
                    <button
                      type="submit"
                      className="w-full h-12 rounded-xl bg-[#0A0A0A] text-white text-sm font-medium hover:bg-[#18181B] transition-colors cursor-pointer"
                    >
                      Confirm Appointment Request
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 px-4 rounded-xl border border-slate-200 bg-white text-xs font-medium text-[#0A0A0A] hover:border-[#0284C7] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#0284C7]" />
                        Book via WhatsApp
                      </a>
                      <a
                        href={SALON_INFO.phoneHref}
                        className="inline-flex h-11 items-center justify-center gap-2 px-4 rounded-xl border border-slate-200 bg-white text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors whitespace-nowrap tabular-nums"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#0284C7]" />
                        Call 096866 66677
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
