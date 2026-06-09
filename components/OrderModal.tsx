'use client';

import { useState, useEffect } from 'react';
import { X, Sparkles, ShoppingBag, CheckCircle, ChevronRight, Scissors } from 'lucide-react';
import { createOrder, Item, Measurements } from '@/lib/supabase';

export default function OrderModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Order Options State
  const [orderType, setOrderType] = useState<'ready-made' | 'custom' | 'material'>('ready-made');
  
  // Custom sizing toggle
  const [showMeasurements, setShowMeasurements] = useState(false);
  
  // Size/Measurements fields
  const [selectedSize, setSelectedSize] = useState('M');
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hips, setHips] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');
  
  // Fabric yards quantity (for material)
  const [yards, setYards] = useState('2');

  // Customer Contact
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ item: Item }>;
      if (customEvent.detail && customEvent.detail.item) {
        const product = customEvent.detail.item;
        setItem(product);
        setOrderType(product.type === 'material' ? 'material' : 'ready-made');
        
        // Reset state
        setIsSuccess(false);
        setShowMeasurements(false);
        setSelectedSize('M');
        setBust('');
        setWaist('');
        setHips('');
        setShoulder('');
        setHeight('');
        setYards('2');
        setName('');
        setEmail('');
        setPhone('');
        setNotes('');
        setIsOpen(true);
      }
    };

    window.addEventListener('open-order-modal', handleOpen);
    return () => window.removeEventListener('open-order-modal', handleOpen);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!item || !name || !email || !phone) return;

    setLoading(true);

    try {
      let finalMeasurements: Measurements | null = null;
      let finalNotes = notes;

      if (orderType === 'material') {
        finalNotes = `Requested Fabric Quantity: ${yards} yards. \nNotes: ${notes}`;
      } else if (orderType === 'ready-made') {
        if (showMeasurements) {
          // Optional measurements provided
          finalMeasurements = {
            bust: bust ? parseFloat(bust) : undefined,
            waist: waist ? parseFloat(waist) : undefined,
            hips: hips ? parseFloat(hips) : undefined,
            shoulder: shoulder ? parseFloat(shoulder) : undefined,
            height: height ? parseFloat(height) : undefined,
            unit,
          };
        } else {
          // Standard size ordered
          finalNotes = `Ordered Standard Size: ${selectedSize}. \nNotes: ${notes}`;
        }
      } else if (orderType === 'custom') {
        // Custom bespoke gown order type
        finalMeasurements = {
          bust: bust ? parseFloat(bust) : undefined,
          waist: waist ? parseFloat(waist) : undefined,
          hips: hips ? parseFloat(hips) : undefined,
          shoulder: shoulder ? parseFloat(shoulder) : undefined,
          height: height ? parseFloat(height) : undefined,
          unit,
        };
      }

      await createOrder({
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        order_type: orderType,
        item_id: item.id,
        measurements: finalMeasurements,
        notes: finalNotes,
        session_date: null,
      });

      setIsSuccess(true);
    } catch (error) {
      console.error('Submit order error:', error);
      alert('Failed to place order request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !item) return null;

  const hasDiscount = item.discount_percent > 0;
  const finalPrice = hasDiscount 
    ? item.price * (1 - item.discount_percent / 100) 
    : item.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={() => setIsOpen(false)}
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl glass-panel rounded-2xl overflow-y-auto max-h-[90vh] shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="sticky top-0 bg-charcoal-950/90 backdrop-blur-md px-6 py-4 border-b border-white/5 flex items-center justify-between z-20">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gold" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-white">
              {item.type === 'ready-made' ? 'Request Custom Fit / Gown' : 'Request Premium Material'}
            </h3>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-charcoal-400 hover:text-white p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {isSuccess ? (
          <div className="p-8 text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-2 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-semibold text-white tracking-wide">Order Request Sent!</h4>
            <p className="text-sm text-charcoal-400 max-w-sm leading-relaxed mx-auto">
              Your inquiry for the **{item.name}** has been received. Queenzy will contact you directly to confirm sizing details, shipping costs, and payment options.
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 px-6 py-2.5 rounded-full bg-white text-charcoal-950 text-xs font-semibold tracking-widest uppercase hover:bg-gold-100 active:scale-95 transition-all flex items-center gap-1 mx-auto"
            >
              Continue Shopping
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
            
            {/* Product Summary */}
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="w-12 h-16 rounded-md bg-charcoal-900 border border-white/10 flex items-center justify-center text-gold flex-shrink-0">
                {item.type === 'ready-made' ? <Sparkles className="w-5 h-5" /> : <Scissors className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white line-clamp-1">{item.name}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-sm text-gold font-bold">${finalPrice.toFixed(2)}</span>
                  {hasDiscount && <span className="text-xs text-charcoal-500 line-through">${item.price.toFixed(2)}</span>}
                  <span className="text-[10px] text-charcoal-400 tracking-wider font-mono">
                    {item.type === 'material' ? ' / yard' : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Sizing Choices (For Ready-Made Dress only) */}
            {item.type === 'ready-made' && (
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">Fitting Preference</span>
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => { setOrderType('ready-made'); setShowMeasurements(false); }}
                    className={`py-2.5 rounded-lg border text-xs font-semibold tracking-wider uppercase transition-all ${
                      orderType === 'ready-made' && !showMeasurements
                        ? 'bg-white text-charcoal-950 border-white'
                        : 'border-white/10 text-charcoal-400 hover:border-white/20'
                    }`}
                  >
                    Standard Size
                  </button>
                  <button
                    type="button"
                    onClick={() => { setOrderType('custom'); setShowMeasurements(true); }}
                    className={`py-2.5 rounded-lg border text-xs font-semibold tracking-wider uppercase transition-all ${
                      orderType === 'custom' || showMeasurements
                        ? 'bg-white text-charcoal-950 border-white'
                        : 'border-white/10 text-charcoal-400 hover:border-white/20'
                    }`}
                  >
                    Bespoke Tailoring
                  </button>
                </div>

                {/* Standard Size Selector */}
                {orderType === 'ready-made' && !showMeasurements && (
                  <div className="flex flex-col gap-1.5 mt-2">
                    <label className="text-xs uppercase tracking-wider text-charcoal-400">Select Size</label>
                    <div className="flex gap-2.5 flex-wrap">
                      {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`w-10 h-10 rounded-lg border text-xs font-bold transition-all ${
                            selectedSize === sz
                              ? 'border-gold bg-gold text-black shadow-md shadow-gold-500/10'
                              : 'border-white/10 text-white hover:border-white/20'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Show toggle for custom optional measurements if ordering standard */}
                {orderType === 'ready-made' && (
                  <div className="flex items-center gap-2.5 mt-1">
                    <input
                      id="opt-measurements"
                      type="checkbox"
                      checked={showMeasurements}
                      onChange={(e) => setShowMeasurements(e.target.checked)}
                      className="rounded border-white/10 text-gold bg-charcoal-900 focus:ring-0 focus:ring-offset-0"
                    />
                    <label htmlFor="opt-measurements" className="text-xs text-charcoal-400 hover:text-white cursor-pointer select-none">
                      Provide custom measurements for a perfect fit (Optional)
                    </label>
                  </div>
                )}
              </div>
            )}

            {/* Fabric Yardage Selector (For Material Fabrics only) */}
            {item.type === 'material' && (
              <div className="flex flex-col gap-2">
                <label htmlFor="quantity-yards" className="text-xs uppercase tracking-wider text-charcoal-400">Desired Quantity (Yards) *</label>
                <div className="flex items-center gap-3">
                  <input
                    id="quantity-yards"
                    type="number"
                    min="1"
                    max="100"
                    required
                    value={yards}
                    onChange={(e) => setYards(e.target.value)}
                    className="w-24 px-4 py-2.5 rounded-lg bg-charcoal-900 border border-white/10 text-sm text-white focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                  />
                  <span className="text-sm text-charcoal-400">
                    Total Estimated Material Cost: <strong className="text-white">${(finalPrice * parseFloat(yards || '0')).toFixed(2)}</strong>
                  </span>
                </div>
              </div>
            )}

            {/* Optional Custom Measurements Form */}
            {(showMeasurements || orderType === 'custom') && (
              <div className="bg-white/5 p-5 rounded-xl border border-white/5 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-gold font-semibold">Measurements (Optional)</span>
                  <div className="flex border border-white/10 rounded-md overflow-hidden text-xs">
                    <button
                      type="button"
                      onClick={() => setUnit('inches')}
                      className={`px-2.5 py-1 ${unit === 'inches' ? 'bg-gold text-black font-semibold' : 'text-charcoal-300'}`}
                    >
                      Inches
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit('cm')}
                      className={`px-2.5 py-1 ${unit === 'cm' ? 'bg-gold text-black font-semibold' : 'text-charcoal-300'}`}
                    >
                      cm
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="bust" className="text-[10px] uppercase text-charcoal-400">Bust</label>
                    <input
                      id="bust"
                      type="number"
                      step="0.1"
                      value={bust}
                      onChange={(e) => setBust(e.target.value)}
                      placeholder={unit === 'inches' ? 'e.g. 34' : 'e.g. 86'}
                      className="px-3 py-1.5 rounded bg-charcoal-900 border border-white/10 text-xs text-white focus:outline-none focus:border-gold/50"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="waist" className="text-[10px] uppercase text-charcoal-400">Waist</label>
                    <input
                      id="waist"
                      type="number"
                      step="0.1"
                      value={waist}
                      onChange={(e) => setWaist(e.target.value)}
                      placeholder={unit === 'inches' ? 'e.g. 26' : 'e.g. 66'}
                      className="px-3 py-1.5 rounded bg-charcoal-900 border border-white/10 text-xs text-white focus:outline-none focus:border-gold/50"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="hips" className="text-[10px] uppercase text-charcoal-400">Hips</label>
                    <input
                      id="hips"
                      type="number"
                      step="0.1"
                      value={hips}
                      onChange={(e) => setHips(e.target.value)}
                      placeholder={unit === 'inches' ? 'e.g. 36' : 'e.g. 91'}
                      className="px-3 py-1.5 rounded bg-charcoal-900 border border-white/10 text-xs text-white focus:outline-none focus:border-gold/50"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="shoulder" className="text-[10px] uppercase text-charcoal-400">Shoulder Width</label>
                    <input
                      id="shoulder"
                      type="number"
                      step="0.1"
                      value={shoulder}
                      onChange={(e) => setShoulder(e.target.value)}
                      placeholder={unit === 'inches' ? 'e.g. 15' : 'e.g. 38'}
                      className="px-3 py-1.5 rounded bg-charcoal-900 border border-white/10 text-xs text-white focus:outline-none focus:border-gold/50"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="height" className="text-[10px] uppercase text-charcoal-400">Height</label>
                    <input
                      id="height"
                      type="number"
                      step="0.1"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder={unit === 'inches' ? 'e.g. 64' : 'e.g. 162'}
                      className="px-3 py-1.5 rounded bg-charcoal-900 border border-white/10 text-xs text-white focus:outline-none focus:border-gold/50"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Customer Contact Details */}
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">Contact Details</span>
              
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sarah Connor"
                  className="w-full px-4 py-2.5 rounded-lg bg-charcoal-900 border border-white/10 text-sm text-white focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-charcoal-900 border border-white/10 text-sm text-white focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-phone" className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 803 123 4567"
                    className="w-full px-4 py-2.5 rounded-lg bg-charcoal-900 border border-white/10 text-sm text-white focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all"
                  />
                </div>
              </div>

              {/* Special Instructions */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-notes" className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">Special Requests / Notes</label>
                <textarea
                  id="contact-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., Any color variations, shipping preferences, or special dates."
                  rows={3.5}
                  className="w-full px-4 py-2.5 rounded-lg bg-charcoal-900 border border-white/10 text-sm text-white focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-all resize-none"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3 rounded-lg bg-gradient-to-r from-gold-600 to-gold-400 text-charcoal-950 text-xs font-semibold tracking-widest uppercase hover:from-gold-500 hover:to-gold-300 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Sending Request...' : 'Send Order Inquiry'}
            </button>

          </form>
        )}
      </div>
    </div>
  );
}
