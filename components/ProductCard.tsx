'use client';

import Link from 'next/link';
import { Sparkles, Scissors, ShoppingBag, ArrowRight } from 'lucide-react';
import { Item } from '@/lib/supabase';

interface ProductCardProps {
  item: Item;
}

export default function ProductCard({ item }: ProductCardProps) {
  const { id, name, description, price, discount_percent, type, stock_status, images = [] } = item;

  // Price calculations
  const hasDiscount = discount_percent > 0;
  const finalPrice = hasDiscount 
    ? price * (1 - discount_percent / 100) 
    : price;

  const isSoldOut = stock_status === 'sold-out';

  // Check first media
  const firstMedia = images.length > 0 ? images[0] : null;

  const isVideoUrl = (url: string) => {
    const videoExtensions = ['.mp4', '.mov', '.webm', '.ogg', '.avi', '.m4v'];
    try {
      const parsedUrl = new URL(url);
      const pathname = parsedUrl.pathname.toLowerCase();
      if (videoExtensions.some(ext => pathname.endsWith(ext))) return true;
      if (
        url.includes('youtube.com') || 
        url.includes('youtu.be') || 
        url.includes('vimeo.com') ||
        url.startsWith('data:video/')
      ) return true;
    } catch {
      if (url.startsWith('data:video/')) return true;
      const lower = url.toLowerCase();
      if (videoExtensions.some(ext => lower.endsWith(ext))) return true;
    }
    return false;
  };

  const isVideo = firstMedia ? isVideoUrl(firstMedia) : false;

  // Video hover controls
  const handleMouseEnter = (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    video.play().catch(() => {});
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <Link 
      href={`/product/${id}`}
      className="group relative flex flex-col bg-white border border-zinc-200 hover:border-zinc-900 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer h-full"
    >
      
      {/* Product Image Box / Custom Premium Placeholder */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-50 border-b border-zinc-150">
        
        {/* Absolute Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {hasDiscount && (
            <span className="bg-red-500 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
              {discount_percent}% OFF
            </span>
          )}
          {isSoldOut && (
            <span className="bg-zinc-900 text-zinc-300 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
              SOLD OUT
            </span>
          )}
        </div>

        {/* Type Icon Badge */}
        <div className="absolute top-3 right-3 z-10 bg-white/90 border border-zinc-200 w-7 h-7 rounded-full flex items-center justify-center text-zinc-700 shadow">
          {type === 'ready-made' ? (
            <Sparkles className="w-3.5 h-3.5 text-zinc-900" />
          ) : (
            <Scissors className="w-3.5 h-3.5 text-zinc-900" />
          )}
        </div>

        {/* Media Rendering */}
        <div className="w-full h-full flex flex-col items-center justify-center relative">
          {firstMedia ? (
            isVideo ? (
              <video
                src={firstMedia}
                muted
                loop
                playsInline
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={firstMedia}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            )
          ) : (
            // Silhouette SVG Graphic
            <div className="w-full h-full flex flex-col items-center justify-center p-6 transition-transform duration-700 group-hover:scale-105">
              {type === 'ready-made' ? (
                // Gown Outline SVG
                <svg
                  className="w-16 h-36 text-zinc-300/40 group-hover:text-zinc-400/50 transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  viewBox="0 0 100 200"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M 50 25 C 40 40, 36 60, 42 75 C 44 80, 42 90, 38 100 C 30 120, 22 150, 18 180 L 82 180 C 78 150, 70 120, 62 100 C 58 90, 56 80, 58 75 C 64 60, 60 40, 50 25 Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M 40 50 L 60 50 M 42 65 L 58 65" opacity="0.6" />
                </svg>
              ) : (
                // Fabric Roll Silhouette SVG
                <svg
                  className="w-16 h-36 text-zinc-300/40 group-hover:text-zinc-400/50 transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  viewBox="0 0 100 200"
                >
                  <rect x="25" y="35" width="50" height="120" rx="4" />
                  <path d="M 25 50 L 75 50 M 25 70 L 75 70 M 25 90 L 75 90 M 25 110 L 75 110" strokeDasharray="2 2" opacity="0.4" />
                </svg>
              )}
            </div>
          )}
        </div>

        {/* Description overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Info & Price Footer */}
      <div className="p-4 flex flex-col gap-2.5 bg-white">
        <div className="flex flex-col gap-1">
          <span className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
            {type === 'ready-made' ? 'Ready Gown' : 'Luxury Fabric'}
          </span>
          <h3 className="text-xs font-bold tracking-wide text-zinc-900 group-hover:text-zinc-700 transition-colors line-clamp-1 uppercase">
            {name}
          </h3>
        </div>

        {/* Price Tag & Trigger Link */}
        <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-black text-zinc-900 font-mono">
              ${finalPrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-[10px] text-zinc-400 line-through font-mono">
                ${price.toFixed(2)}
              </span>
            )}
            {type === 'material' && (
              <span className="text-[9px] text-zinc-500 lowercase">
                /yd
              </span>
            )}
          </div>
          <span className="text-[9px] font-black tracking-widest uppercase text-zinc-900 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
            VIEW <ArrowRight className="w-2.5 h-2.5" />
          </span>
        </div>
      </div>

    </Link>
  );
}
