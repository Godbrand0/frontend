'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Sparkles,
  Scissors,
  ShoppingBag,
  CheckCircle,
  ChevronRight,
  Play,
  Calendar,
  Ruler,
  Package,
} from 'lucide-react';
import { fetchItemById, createOrder, Item, Measurements } from '@/lib/supabase';

// Helper: detect video URLs
function isVideoUrl(url: string): boolean {
  const videoExts = ['.mp4', '.mov', '.webm', '.ogg', '.avi', '.m4v'];
  const lower = url.toLowerCase();
  if (url.startsWith('data:video/')) return true;
  if (url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com')) return true;
  if (videoExts.some(ext => lower.endsWith(ext))) return true;
  try {
    const parsed = new URL(url);
    if (videoExts.some(ext => parsed.pathname.toLowerCase().endsWith(ext))) return true;
  } catch { /* not a valid URL */ }
  return false;
}

// Helper: get YouTube embed URL
function getYouTubeEmbedUrl(url: string): string | null {
  try {
    if (url.includes('youtube.com/watch')) {
      const id = new URL(url).searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch { /* */ }
  return null;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  // Order form state
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [useCustomMeasurements, setUseCustomMeasurements] = useState(false);
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hips, setHips] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [height, setHeight] = useState('');
  const [measureUnit, setMeasureUnit] = useState<'inches' | 'cm'>('inches');
  const [yards, setYards] = useState('1');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchItemById(resolvedParams.id);
      setItem(data);
      setLoading(false);
    };
    load();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin" />
          <span className="text-xs text-zinc-500 tracking-widest uppercase">Loading product...</span>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-6">
        <h2 className="text-2xl font-bold text-zinc-900">Product Not Found</h2>
        <p className="text-zinc-500 text-sm">This product may have been removed or doesn&apos;t exist.</p>
        <Link href="/" className="px-6 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 transition-all">
          Back to Home
        </Link>
      </div>
    );
  }

  const { images = [], price, discount_percent, type, stock_status, description } = item;
  const hasDiscount = discount_percent > 0;
  const finalPrice = hasDiscount ? price * (1 - discount_percent / 100) : price;
  const isSoldOut = stock_status === 'sold-out';
  const activeMedia = images.length > 0 ? images[activeMediaIndex] : null;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;
    setSubmitting(true);

    let measurements: Measurements | null = null;
    if (useCustomMeasurements && type === 'ready-made') {
      measurements = {
        bust: bust ? parseFloat(bust) : undefined,
        waist: waist ? parseFloat(waist) : undefined,
        hips: hips ? parseFloat(hips) : undefined,
        shoulder: shoulder ? parseFloat(shoulder) : undefined,
        height: height ? parseFloat(height) : undefined,
        unit: measureUnit,
      };
    }

    try {
      await createOrder({
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        order_type: type === 'ready-made' ? (useCustomMeasurements ? 'custom' : 'ready-made') : 'material',
        item_id: item.id,
        measurements,
        notes: type === 'material' ? `Yards: ${yards}. ${notes}` : `Size: ${selectedSize || 'Custom'}. ${notes}`,
        session_date: null,
      });
      setOrderSuccess(true);
    } catch (err) {
      console.error('Order submission error:', err);
      alert('Failed to submit order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const triggerBooking = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-booking-modal'));
    }
  };

  // Render active media
  const renderActiveMedia = () => {
    if (!activeMedia) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-zinc-50">
          <div className="absolute inset-0 bg-radial-gradient from-zinc-500/10 via-transparent to-transparent opacity-50 pointer-events-none" />
          {type === 'ready-made' ? (
            <svg className="w-32 h-56 text-zinc-400/30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 100 200">
              <path strokeLinecap="round" strokeLinejoin="round" d="M 50 25 C 40 40, 36 60, 42 75 C 44 80, 42 90, 38 100 C 30 120, 22 150, 18 180 L 82 180 C 78 150, 70 120, 62 100 C 58 90, 56 80, 58 75 C 64 60, 60 40, 50 25 Z" />
            </svg>
          ) : (
            <svg className="w-32 h-56 text-zinc-400/30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 100 200">
              <rect x="25" y="30" width="50" height="130" rx="6" />
              <path d="M 25 50 L 75 50 M 25 70 L 75 70 M 25 90 L 75 90 M 25 110 L 75 110 M 25 130 L 75 130" strokeDasharray="2 2" opacity="0.4" />
            </svg>
          )}
          <span className="text-[10px] tracking-widest text-zinc-400 font-mono mt-4 uppercase">No media uploaded</span>
        </div>
      );
    }

    if (isVideoUrl(activeMedia)) {
      const ytEmbed = getYouTubeEmbedUrl(activeMedia);
      if (ytEmbed) {
        return <iframe src={ytEmbed} className="w-full h-full" allow="autoplay; encrypted-media" allowFullScreen />;
      }
      return (
        <video src={activeMedia} controls autoPlay muted loop playsInline className="w-full h-full object-contain bg-black" />
      );
    }

    // eslint-disable-next-line @next/next/no-img-element
    return <img src={activeMedia} alt={item.name} className="w-full h-full object-contain" />;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 text-zinc-900">
      {/* Back Navigation */}
      <Link
        href={type === 'ready-made' ? '/dresses' : '/materials'}
        className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-900 tracking-widest uppercase mb-8 transition-colors group font-semibold"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to {type === 'ready-made' ? 'Dresses' : 'Materials'}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* ===== LEFT COLUMN: Media Gallery ===== */}
        <div className="flex flex-col gap-4">
          {/* Active Media */}
          <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-sage-300 bg-sage-100/60 flex items-center justify-center">
            {renderActiveMedia()}

            {/* Badges */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
              {hasDiscount && (
                <span className="bg-red-500/90 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md">
                  {discount_percent}% OFF
                </span>
              )}
              {isSoldOut && (
                <span className="bg-zinc-800 text-zinc-300 border border-zinc-700 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-md">
                  SOLD OUT
                </span>
              )}
            </div>
            <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md border border-sage-300 w-9 h-9 rounded-full flex items-center justify-center text-zinc-700 shadow-md">
              {type === 'ready-made' ? <Sparkles className="w-4 h-4 text-zinc-900" /> : <Scissors className="w-4 h-4 text-zinc-900" />}
            </div>
          </div>

          {/* Thumbnail Strip */}
          {images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((media, i) => {
                const isVid = isVideoUrl(media);
                const isActive = i === activeMediaIndex;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveMediaIndex(i)}
                    className={`relative flex-shrink-0 w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      isActive ? 'border-zinc-900 shadow-md shadow-zinc-900/15 scale-105' : 'border-zinc-200 hover:border-zinc-400 opacity-70 hover:opacity-100'
                    }`}
                  >
                    {isVid ? (
                      <div className="w-full h-full bg-zinc-100 flex items-center justify-center">
                        <Play className="w-5 h-5 text-zinc-900" />
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={media} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ===== RIGHT COLUMN: Product Info & Order Form ===== */}
        <div className="flex flex-col gap-6">
          {/* Product Info */}
          <div>
            <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-900 font-bold">
              {type === 'ready-made' ? 'Ready-Made Gown' : 'Premium Fabric'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 mt-1 tracking-tight leading-tight">{item.name}</h1>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-zinc-900">${finalPrice.toFixed(2)}</span>
            {hasDiscount && <span className="text-lg text-zinc-400 line-through">${price.toFixed(2)}</span>}
            {type === 'material' && <span className="text-sm text-zinc-500">/ Yard</span>}
          </div>

          {/* Description */}
          <p className="text-sm text-zinc-600 leading-relaxed border-t border-zinc-200 pt-5 font-light">
            {description || 'Bespoke tailoring, designed with extreme precision and handmade craft.'}
          </p>

          {/* ===== ORDER FORM ===== */}
          {orderSuccess ? (
            <div className="glass-panel rounded-2xl border border-emerald-500/35 p-8 text-center flex flex-col items-center gap-4 mt-2 bg-emerald-50/20">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-500/35 flex items-center justify-center text-emerald-600 animate-bounce">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-semibold text-zinc-900 tracking-wide">Order Request Submitted!</h4>
              <p className="text-sm text-zinc-500 max-w-sm leading-relaxed font-light">
                Queenzy will review your request and reach out to you via email or phone to confirm pricing, sizing, and delivery details.
              </p>
              <Link
                href="/"
                className="mt-2 px-6 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-semibold tracking-widest uppercase hover:bg-zinc-800 active:scale-95 transition-all flex items-center gap-1"
              >
                Continue Shopping <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmitOrder} className="glass-panel rounded-2xl border border-sage-300 p-6 flex flex-col gap-5 mt-2">
              <div className="flex items-center gap-2 pb-3 border-b border-sage-200">
                <ShoppingBag className="w-5 h-5 text-zinc-900" />
                <h3 className="text-sm font-bold tracking-wider uppercase text-zinc-900">
                  {type === 'ready-made' ? 'Request This Gown' : 'Request This Fabric'}
                </h3>
              </div>

              {/* Contact Fields */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Full Name *</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition-all focus:ring-1 focus:ring-zinc-900/20" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Email *</label>
                  <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition-all focus:ring-1 focus:ring-zinc-900/20" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Phone *</label>
                  <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="+234 803 123 4567"
                    className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 transition-all focus:ring-1 focus:ring-zinc-900/20" />
                </div>
              </div>

              {/* Type-Specific Fields */}
              {type === 'ready-made' ? (
                <div className="flex flex-col gap-4 border-t border-sage-200 pt-4">
                  {/* Size Selector */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Ruler className="w-3.5 h-3.5 text-zinc-900" />
                      <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Select Size</label>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SIZES.map(s => (
                        <button key={s} type="button" onClick={() => { setSelectedSize(s); setUseCustomMeasurements(false); }}
                          className={`px-4 py-2 rounded-lg text-xs font-bold tracking-wider border transition-all cursor-pointer ${
                            selectedSize === s && !useCustomMeasurements
                              ? 'bg-zinc-900 text-white border-zinc-900' : 'border-sage-300 text-zinc-700 hover:border-zinc-500 bg-sage-50/60'
                          }`}
                        >{s}</button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Measurements Toggle */}
                  <button type="button" onClick={() => { setUseCustomMeasurements(!useCustomMeasurements); setSelectedSize(''); }}
                    className={`w-full py-2.5 rounded-lg border text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      useCustomMeasurements ? 'bg-zinc-900 border-zinc-900 text-white' : 'border-sage-300 text-zinc-600 hover:border-sage-500 bg-sage-50/60'
                    }`}
                  >
                    {useCustomMeasurements ? '✓ Using Custom Measurements' : 'Or Provide Custom Measurements'}
                  </button>

                  {useCustomMeasurements && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-sage-100/60 rounded-xl border border-sage-300">
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Bust</label>
                        <input type="number" value={bust} onChange={e => setBust(e.target.value)} placeholder="34"
                          className="px-3 py-2 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Waist</label>
                        <input type="number" value={waist} onChange={e => setWaist(e.target.value)} placeholder="26"
                          className="px-3 py-2 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Hips</label>
                        <input type="number" value={hips} onChange={e => setHips(e.target.value)} placeholder="36"
                          className="px-3 py-2 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Shoulder</label>
                        <input type="number" value={shoulder} onChange={e => setShoulder(e.target.value)} placeholder="15"
                          className="px-3 py-2 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Height</label>
                        <input type="number" value={height} onChange={e => setHeight(e.target.value)} placeholder="65"
                          className="px-3 py-2 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Unit</label>
                        <select value={measureUnit} onChange={e => setMeasureUnit(e.target.value as 'inches' | 'cm')}
                          className="px-3 py-2 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900">
                          <option value="inches">Inches</option>
                          <option value="cm">CM</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Material: Yards selector */
                <div className="flex flex-col gap-2 border-t border-sage-200 pt-4">
                  <div className="flex items-center gap-2">
                    <Package className="w-3.5 h-3.5 text-zinc-900" />
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Yards Required</label>
                  </div>
                  <input type="number" min="1" value={yards} onChange={e => setYards(e.target.value)} placeholder="1"
                    className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 transition-all" />
                  <span className="text-[10px] text-zinc-500">
                    Estimated Total: <strong className="text-zinc-900">${(finalPrice * (parseFloat(yards) || 1)).toFixed(2)}</strong>
                  </span>
                </div>
              )}

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Additional Notes (Optional)</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Any special requests, alterations, or delivery preferences..."
                  className="w-full px-4 py-2.5 rounded-lg bg-sage-50/80 border border-sage-300 text-sm text-zinc-900 focus:outline-none focus:border-zinc-900 transition-all resize-none placeholder-zinc-400" />
              </div>

              {/* Submit */}
              <button type="submit" disabled={isSoldOut || submitting}
                className="w-full py-3.5 rounded-xl bg-zinc-900 text-white text-xs font-bold tracking-widest uppercase hover:bg-zinc-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
              >
                <ShoppingBag className="w-4 h-4" />
                {submitting ? 'Submitting...' : isSoldOut ? 'Sold Out' : 'Submit Order Request'}
              </button>

              {/* Book Session CTA */}
              <button type="button" onClick={triggerBooking}
                className="w-full py-2.5 rounded-lg border border-sage-300 text-zinc-700 text-[10px] tracking-widest uppercase hover:border-zinc-900 hover:text-zinc-900 transition-all flex items-center justify-center gap-2 cursor-pointer bg-sage-50/60"
              >
                <Calendar className="w-3.5 h-3.5 text-zinc-900" />
                Or Book a Personal Styling Session
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
