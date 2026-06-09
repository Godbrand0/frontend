'use client';

import { useState, useEffect } from 'react';
import { fetchItems, Item } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import OrderModal from '@/components/OrderModal';
import { SlidersHorizontal, Search, Sparkles, HelpCircle } from 'lucide-react';

export default function DressesCatalog() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // newest, price-asc, price-desc
  const [maxPrice, setMaxPrice] = useState<number>(1500);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchItems();
        setItems(data.filter((item) => item.type === 'ready-made'));
      } catch (err) {
        console.error('Error loading dresses:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter & Sort Logic
  const filteredItems = items
    .filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                            item.description.toLowerCase().includes(search.toLowerCase());
      
      const finalPrice = item.discount_percent > 0 
        ? item.price * (1 - item.discount_percent / 100)
        : item.price;
      const matchesPrice = finalPrice <= maxPrice;

      return matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      const finalPriceA = a.discount_percent > 0 ? a.price * (1 - a.discount_percent / 100) : a.price;
      const finalPriceB = b.discount_percent > 0 ? b.price * (1 - b.discount_percent / 100) : b.price;

      if (sortBy === 'price-asc') return finalPriceA - finalPriceB;
      if (sortBy === 'price-desc') return finalPriceB - finalPriceA;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <div className="min-h-screen py-24 px-6 md:px-12 text-zinc-900">
      <div className="max-w-7xl mx-auto glass-panel border border-sage-300 rounded-3xl p-8 md:p-12 shadow-xl">
        
        {/* Header Title */}
        <div className="text-center sm:text-left mb-12">
          <span className="text-xs font-bold tracking-[0.25em] text-zinc-550 uppercase flex items-center justify-center sm:justify-start gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
            Signature Collections
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-950 mt-2 uppercase">
            Bespoke & Ready Gowns
          </h1>
          <p className="text-xs text-zinc-500 font-light mt-2 max-w-xl leading-relaxed">
            Browse our luxury couture catalog. Each dress can be ordered in standard sizes or tailored specifically to your custom body measurements.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-sage-100/60 p-6 rounded-2xl border border-sage-300 mb-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          
          {/* Search Input */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="search-input" className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Search Gowns</label>
            <div className="relative">
              <input
                id="search-input"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Velvet, silk, wedding..."
                className="w-full pl-9 pr-4 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-gold/50"
              />
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-450" />
            </div>
          </div>

          {/* Sort Selector */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sort-select" className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Sort By</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-xs text-zinc-900 focus:outline-none focus:border-gold/50"
            >
              <option value="newest">Newest Added</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Max Price Filter */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="price-range" className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Max Price</label>
              <span className="text-xs text-zinc-900 font-bold font-mono">${maxPrice}</span>
            </div>
            <input
              id="price-range"
              type="range"
              min="50"
              max="2000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-gold-600 h-1 bg-sage-300 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => { setSearch(''); setSortBy('newest'); setMaxPrice(1500); }}
            className="w-full py-2 bg-sage-50/60 border border-sage-300 hover:border-gold/40 hover:bg-gold-50/30 text-[10px] tracking-widest uppercase text-zinc-800 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer h-9"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>

        {/* Catalog Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-sage-200/60 border border-sage-300 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-24 bg-sage-100/60 rounded-2xl border border-sage-300 max-w-lg mx-auto">
            <HelpCircle className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-zinc-900 tracking-wide">No Gowns Found</h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed mt-1">
              Try adjusting your search terms or price range filters to view more items.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      {/* Booking / Sizing Modals */}
      <OrderModal />
    </div>
  );
}
