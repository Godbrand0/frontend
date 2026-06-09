'use client';

import { useState, useEffect } from 'react';
import { fetchItems, Item } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import OrderModal from '@/components/OrderModal';
import { SlidersHorizontal, Search, Scissors, HelpCircle } from 'lucide-react';

export default function MaterialsCatalog() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // newest, price-asc, price-desc
  const [maxPrice, setMaxPrice] = useState<number>(150);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchItems();
        setItems(data.filter((item) => item.type === 'material'));
      } catch (err) {
        console.error('Error loading materials:', err);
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
      // Newest (default)
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <div className="min-h-screen py-16 px-6 md:px-12 text-zinc-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center sm:text-left mb-12">
          <span className="text-xs font-semibold tracking-[0.25em] text-gold uppercase flex items-center justify-center sm:justify-start gap-1.5">
            <Scissors className="w-3.5 h-3.5" />
            Unsewed Fabrics
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 mt-2">
            Luxury Materials
          </h1>
          <p className="text-sm text-zinc-600 font-light mt-2 max-w-xl leading-relaxed">
            Browse our curated collection of premium sewing materials. We stock authentic silks, Chantilly lace, brocades, and mesh fabrics for your next tailoring project.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="glass-panel p-6 rounded-2xl border border-sage-300 mb-10 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          
          {/* Search Input */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="search-materials" className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Search Materials</label>
            <div className="relative">
              <input
                id="search-materials"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Brocade, lace, silk..."
                className="w-full pl-9 pr-4 py-2 bg-sage-50/80 border border-sage-300 rounded-lg text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-gold/50"
              />
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-400" />
            </div>
          </div>

          {/* Sort Selector */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="sort-materials" className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Sort By</label>
            <select
              id="sort-materials"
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
              <label htmlFor="price-materials" className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Max Price / Yard</label>
              <span className="text-xs text-gold-700 font-bold font-mono">${maxPrice}</span>
            </div>
            <input
              id="price-materials"
              type="range"
              min="10"
              max="250"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-gold-600 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Reset Filters */}
          <button
            onClick={() => { setSearch(''); setSortBy('newest'); setMaxPrice(150); }}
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
              <div key={i} className="aspect-[4/5] bg-sage-200/60 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-24 bg-sage-100/60 rounded-3xl border border-sage-300 max-w-lg mx-auto">
            <HelpCircle className="w-12 h-12 text-zinc-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-zinc-900 tracking-wide">No Materials Found</h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed mt-1">
              Try adjusting your search terms or price range filters to view more items.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-300">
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
