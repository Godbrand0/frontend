'use client';

import { useState, useEffect } from 'react';
import { X, Calendar, Clock, Sparkles, CheckCircle, ChevronRight } from 'lucide-react';
import { createOrder } from '@/lib/supabase';

export default function SessionBookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [ideas, setIdeas] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsSuccess(false);
    };

    window.addEventListener('open-booking-modal', handleOpen);
    return () => window.removeEventListener('open-booking-modal', handleOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date || !time) return;

    setLoading(true);

    try {
      const sessionDateIso = new Date(`${date}T${time}`).toISOString();
      await createOrder({
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        order_type: 'session_booking',
        item_id: null,
        measurements: null,
        notes: ideas || 'No specific ideas described.',
        session_date: sessionDateIso,
      });

      setIsSuccess(true);
      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setDate('');
      setTime('');
      setIdeas('');
    } catch (error) {
      console.error('Booking error:', error);
      alert('Failed to book session. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg glass-panel rounded-2xl overflow-hidden shadow-2xl border border-sage-300 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-sage-300 flex items-center justify-between bg-sage-100/80">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-zinc-900" />
            <h3 className="text-base font-semibold tracking-wider uppercase text-zinc-900">Book Styling Session</h3>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-zinc-500 hover:text-zinc-900 p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {isSuccess ? (
          <div className="p-8 text-center flex flex-col items-center gap-4 bg-white/70">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600 mb-2 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-semibold text-zinc-900 tracking-wide">Appointment Booked!</h4>
            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed">
              Thank you. Queenzy will review your requested slot and reach out to you via email/phone shortly to confirm your booking.
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 px-6 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 active:scale-95 transition-all flex items-center gap-1"
            >
              Close Window
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 bg-white/60">
            <p className="text-xs text-zinc-500 mb-2 leading-relaxed">
              Book a personal physical or virtual styling consultation with Queenzy to discuss custom dresses, measurements, fabric selections, and designs.
            </p>

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-name" className="text-xs uppercase tracking-wider text-zinc-500 font-bold">Full Name *</label>
              <input
                id="booking-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Connor"
                className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900/20 transition-all placeholder-zinc-400"
              />
            </div>

            {/* Contact Group */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-email" className="text-xs uppercase tracking-wider text-zinc-500 font-bold">Email Address *</label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sarah@example.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900/20 transition-all placeholder-zinc-400"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-phone" className="text-xs uppercase tracking-wider text-zinc-500 font-bold">Phone Number *</label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 803 123 4567"
                  className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900/20 transition-all placeholder-zinc-400"
                />
              </div>
            </div>

            {/* Date/Time Group */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-date" className="text-xs uppercase tracking-wider text-zinc-500 font-bold">Preferred Date *</label>
                <div className="relative">
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900/20 transition-all"
                  />
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-zinc-400 pointer-events-none" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="booking-time" className="text-xs uppercase tracking-wider text-zinc-500 font-bold">Preferred Time *</label>
                <div className="relative">
                  <input
                    id="booking-time"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900/20 transition-all"
                  />
                  <Clock className="absolute left-3 top-3 w-4 h-4 text-zinc-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Project Ideas */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-ideas" className="text-xs uppercase tracking-wider text-zinc-500 font-bold">Tell us about your project/ideas</label>
              <textarea
                id="booking-ideas"
                value={ideas}
                onChange={(e) => setIdeas(e.target.value)}
                placeholder="E.g., I want to sew a custom lace dress for a wedding on July 15th. I need styling advice."
                rows={3}
                className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900/20 transition-all resize-none placeholder-zinc-400"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3 rounded-lg bg-zinc-900 text-white text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Submitting Request...' : 'Book Styling Session'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
