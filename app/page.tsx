'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Scissors, Ruler, ShieldCheck, Search, SlidersHorizontal, Play } from 'lucide-react';
import { fetchItems, Item } from '@/lib/supabase';
import InfiniteMarquee from '@/components/InfiniteMarquee';
import ProductCard from '@/components/ProductCard';
import OrderModal from '@/components/OrderModal';

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchItems();
        setItems(data);
      } catch (err) {
        console.error('Error loading home items:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const gowns = items.filter((item) => item.type === 'ready-made');
  const materials = items.filter((item) => item.type === 'material');

  // Filter logic for the catalog section
  const filteredGowns = gowns.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 3);

  const filteredMaterials = materials.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 3);

  const triggerBooking = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-booking-modal'));
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#cbd2c7] text-[#1c1d1b] pb-20 font-sans">
      
      {/* ===== 1. HERO BANNER ===== */}
      <section className="px-6 md:px-12 pt-6 pb-10">
        <div className="relative h-[80vh] w-full rounded-2xl overflow-hidden border border-zinc-900/10 shadow-2xl flex flex-col justify-between p-8 md:p-14">
          {/* Background Photo */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600')`,
              filter: 'brightness(0.92)' 
            }}
          />
          {/* Dark gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 pointer-events-none" />

          {/* Hero Top Content */}
          <div className="relative z-10">
            <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-[0.02em] leading-none uppercase">
              Off —————— <br />
              Boundaries
            </h1>
          </div>

          {/* Hero Bottom Content */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-auto">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.3em] text-white/85 uppercase font-mono">
              ATELIER EST. 2024 / LAGOS
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-wide uppercase text-right sm:text-left">
              We&apos;re <br />
              Unbound
            </h2>
          </div>
        </div>
      </section>

      {/* ===== 2. HORIZONTAL CATEGORY TICKER ===== */}
      <InfiniteMarquee />

      {/* ===== 3. BRAND INTRO (2-COLUMN) ===== */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 border-b border-zinc-900/10">
        <div className="flex flex-col gap-4">
          <span className="text-[14px] font-black tracking-[0.3em] uppercase text-zinc-900">
            QUEENZY COUTURE ®
          </span>
          <p className="text-[13px] text-zinc-700 leading-relaxed font-light max-w-md">
            Queenzy is not just a fashion destination - we are a vibrant community of designers, tailors, and clients celebrating individuality, creativity, and bespoke craftsmanship. We handcraft items that know no boundaries.
          </p>
        </div>
        <div className="flex flex-col justify-between items-start md:items-end gap-6">
          <p className="text-[13px] text-zinc-700 leading-relaxed font-light max-w-md md:text-right">
            We are dedicated to pushing boundaries and redefining the couture process. By sourcing top-tier fabrics and tailoring directly to custom specifications, we bridge the gap between design and perfect fit.
          </p>
          <button 
            onClick={triggerBooking}
            className="px-8 py-3 rounded-full border border-zinc-900 bg-transparent text-zinc-900 hover:bg-zinc-900 hover:text-white text-[11px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            BROWSE NOW <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* ===== 4. FEATURE SHOWCASE (GRID) ===== */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Takes 2/3 of space on desktop) */}
          <div className="lg:col-span-2 relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-900/10 group shadow-lg">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider">
                  Signature Gown Series
                </h3>
                <span className="text-[10px] text-white/70 font-mono tracking-widest uppercase block mt-1">
                  12 items, 2 fabrics
                </span>
              </div>
              <Link 
                href="/dresses"
                className="px-5 py-2 bg-white text-zinc-900 rounded-full text-[10px] font-bold tracking-widest uppercase hover:bg-zinc-100 transition-colors cursor-pointer flex items-center gap-1"
              >
                EXPLORE <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Right Column (Stacked cards) */}
          <div className="flex flex-col gap-8">
            
            {/* Top Stack: Video style card */}
            <div className="relative aspect-[4/2.3] rounded-2xl overflow-hidden border border-zinc-900/10 group shadow-lg flex items-center justify-center">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800')` }}
              />
              <div className="absolute inset-0 bg-black/45 flex flex-col justify-between p-5 z-10">
                <button 
                  onClick={triggerBooking}
                  className="w-10 h-10 rounded-full bg-white/95 text-zinc-900 flex items-center justify-center self-end hover:scale-105 transition-transform shadow cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </button>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Behind the Atelier
                  </h4>
                  <span className="text-[9px] text-white/75 font-mono tracking-widest uppercase block mt-0.5">
                    VIEW DESIGN PROCESS
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Stack: Product card */}
            <div className="relative aspect-[4/2.3] rounded-2xl overflow-hidden border border-zinc-900/10 group shadow-lg">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=800')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                    Luxury Mesh Fabrics
                  </h4>
                  <span className="text-[9px] text-white/70 font-mono tracking-widest uppercase block mt-0.5">
                    28 MATERIALS IN STOCK
                  </span>
                </div>
                <Link 
                  href="/materials"
                  className="px-4 py-1.5 bg-white text-zinc-900 rounded-full text-[9px] font-bold tracking-widest uppercase hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  EXPLORE
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== 5. "WE LOVE TO CRAFT" SHOWCASE SECTION ===== */}
      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="bg-[#b8c0b3] border border-zinc-900/10 rounded-3xl p-8 md:p-14 relative overflow-hidden flex flex-col justify-between min-h-[70vh] shadow-xl">
          {/* Header Title */}
          <div className="relative z-10 max-w-md">
            <h2 className="text-4xl md:text-6xl font-black text-zinc-950 uppercase tracking-tight leading-none">
              We love to <br />
              <span className="italic font-serif font-light text-zinc-900 text-3xl md:text-5xl lowercase block mt-1">
                craft
              </span>
            </h2>
          </div>

          {/* Central Image & Indicators */}
          <div className="relative w-full max-w-md mx-auto my-8 aspect-[4/5] md:aspect-square flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800"
              alt="Tailoring details"
              className="h-full object-contain rounded-xl z-10"
            />
            {/* Visual Pointer Callout 1 */}
            <div className="absolute top-1/4 left-[10%] md:left-[5%] z-20 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-950 animate-ping" />
              <div className="w-2 h-2 rounded-full bg-zinc-950" />
              <span className="bg-white/80 backdrop-blur px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-widest text-zinc-900 border border-zinc-300">
                Fit all waist perfectly
              </span>
            </div>
            {/* Visual Pointer Callout 2 */}
            <div className="absolute bottom-1/3 right-[10%] md:right-[5%] z-20 flex items-center gap-2">
              <span className="bg-white/80 backdrop-blur px-2.5 py-1 rounded text-[9px] font-bold uppercase tracking-widest text-zinc-900 border border-zinc-300">
                Chantilly Mesh Fabric
              </span>
              <div className="w-2 h-2 rounded-full bg-zinc-950" />
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-950 animate-ping" />
            </div>
          </div>

          {/* Bottom Right Title */}
          <div className="relative z-10 text-right mt-auto">
            <h3 className="text-3xl md:text-5xl font-black text-zinc-950 uppercase tracking-widest">
              Great <br />
              <span className="italic font-serif font-light text-zinc-900 text-2xl md:text-4xl lowercase block mt-1">
                outfit
              </span>
            </h3>
          </div>
        </div>
      </section>

      {/* ===== 6. CATALOG ROWS SECTION (WHITE PANEL) ===== */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="bg-white border border-zinc-200/80 rounded-3xl p-8 md:p-12 shadow-lg flex flex-col gap-14">
          
          {/* Catalog Controls Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-zinc-100">
            <h2 className="text-4xl font-extrabold tracking-tight text-zinc-950 uppercase">
              Catalog
            </h2>
            <div className="flex items-center gap-4 w-full sm:w-auto max-w-md">
              <div className="relative flex-grow">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="SEARCH GARMENTS OR FABRICS..."
                  className="w-full pl-9 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                />
                <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-450" />
              </div>
              <button className="px-4 py-2.5 border border-zinc-200 hover:border-zinc-900 rounded-lg text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors flex items-center gap-2 cursor-pointer bg-white">
                <SlidersHorizontal className="w-4 h-4" />
                Filter
              </button>
            </div>
          </div>

          {/* Row 1: Gowns */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
            {/* Left sidebar details */}
            <div className="flex flex-col justify-between py-2 border-r border-zinc-100 pr-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-lg font-bold uppercase tracking-wider text-zinc-900">
                    Gown Series
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono font-bold">({gowns.length})</span>
                </div>
                <p className="text-[12px] text-zinc-500 leading-relaxed font-light">
                  From classic designs that exude refined elegance to contemporary ready-to-wear styling, our gowns are a statement of responsible luxury.
                </p>
              </div>
              <Link 
                href="/dresses"
                className="mt-6 px-4 py-2 border border-zinc-200 hover:border-zinc-900 rounded-lg text-[10px] font-bold tracking-widest uppercase text-zinc-900 transition-colors text-center w-full md:w-auto cursor-pointer inline-block"
              >
                See all Gowns
              </Link>
            </div>
            {/* Right product list */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="aspect-[3/4] bg-zinc-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : filteredGowns.length === 0 ? (
                <div className="text-center py-12 text-zinc-400 text-sm">
                  No gowns found matching the criteria.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {filteredGowns.map((item) => (
                    <ProductCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Row 2: Fabrics */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 border-t border-zinc-100 pt-14">
            {/* Left sidebar details */}
            <div className="flex flex-col justify-between py-2 border-r border-zinc-100 pr-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-lg font-bold uppercase tracking-wider text-zinc-900">
                    Luxury Fabrics
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono font-bold">({materials.length})</span>
                </div>
                <p className="text-[12px] text-zinc-500 leading-relaxed font-light">
                  Source authentic silks, brocades, organza meshes, and handwoven lace directly from our inventory for bespoke couture designs.
                </p>
              </div>
              <Link 
                href="/materials"
                className="mt-6 px-4 py-2 border border-zinc-200 hover:border-zinc-900 rounded-lg text-[10px] font-bold tracking-widest uppercase text-zinc-900 transition-colors text-center w-full md:w-auto cursor-pointer inline-block"
              >
                See all Fabrics
              </Link>
            </div>
            {/* Right product list */}
            <div className="lg:col-span-3">
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="aspect-[3/4] bg-zinc-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              ) : filteredMaterials.length === 0 ? (
                <div className="text-center py-12 text-zinc-400 text-sm">
                  No premium materials found matching the criteria.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {filteredMaterials.map((item) => (
                    <ProductCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Sizing / Booking Modal Hook */}
      <OrderModal />

    </div>
  );
}
