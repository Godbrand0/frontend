'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Menu, X, Search, ShoppingBag, User } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const triggerBooking = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-booking-modal'));
    }
    setIsOpen(false);
  };

  return (
    <header className="w-full z-50">
      {/* 1. TOP ANNOUNCEMENT BANNER */}
      <div className="w-full bg-zinc-900 text-zinc-100 py-2.5 text-center text-[10px] sm:text-[11px] font-bold tracking-[0.3em] uppercase border-b border-zinc-800">
        Order up to $300 to get a free shipping anywhere
      </div>

      {/* 2. MAIN NAVIGATION CONTAINER */}
      <nav className="w-full bg-white text-zinc-900 border-b border-zinc-200 py-4.5 px-6 md:px-12 transition-all relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Desktop Left Menu */}
          <div className="hidden lg:flex items-center gap-7">
            <Link
              href="/dresses"
              className={`text-[11px] font-bold tracking-[0.2em] uppercase hover:text-zinc-600 transition-colors ${
                pathname === '/dresses' ? 'text-zinc-900 underline underline-offset-4 decoration-2' : 'text-zinc-800'
              }`}
            >
              New Arrivals
            </Link>
            <Link
              href="/dresses"
              className="text-[11px] font-bold tracking-[0.2em] uppercase text-zinc-800 hover:text-zinc-600 transition-colors"
            >
              Gown Collections
            </Link>
            <Link
              href="/materials"
              className={`text-[11px] font-bold tracking-[0.2em] uppercase hover:text-zinc-600 transition-colors ${
                pathname === '/materials' ? 'text-zinc-900 underline underline-offset-4 decoration-2' : 'text-zinc-800'
              }`}
            >
              Luxury Fabrics
            </Link>
          </div>

          {/* Logo / Brand Center */}
          <Link href="/" className="flex items-center gap-1 group text-center mx-auto lg:mx-0">
            <span className="text-[14px] sm:text-[16px] font-black tracking-[0.35em] uppercase text-zinc-900 transition-colors">
              QUEENZY COUTURE ®
            </span>
          </Link>

          {/* Desktop Right Menu & Icons */}
          <div className="hidden lg:flex items-center gap-7">
            <button
              onClick={triggerBooking}
              className="text-[11px] font-bold tracking-[0.2em] uppercase text-zinc-800 hover:text-zinc-600 transition-colors cursor-pointer"
            >
              Services
            </button>
            <Link
              href="/admin"
              className={`text-[11px] font-bold tracking-[0.2em] uppercase hover:text-zinc-600 transition-colors ${
                pathname === '/admin' ? 'text-zinc-900 underline underline-offset-4 decoration-2' : 'text-zinc-800'
              }`}
            >
              Admin Panel
            </Link>

            {/* Icons */}
            <div className="flex items-center gap-4.5 border-l border-zinc-200 pl-6 ml-2">
              <button aria-label="Search" className="text-zinc-800 hover:text-zinc-600 transition-colors cursor-pointer">
                <Search className="w-4 h-4" />
              </button>
              <button aria-label="Profile" className="text-zinc-800 hover:text-zinc-600 transition-colors cursor-pointer">
                <User className="w-4 h-4" />
              </button>
              <button aria-label="Shopping Cart" className="text-zinc-800 hover:text-zinc-600 transition-colors relative cursor-pointer">
                <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-950 hover:text-zinc-700 p-1 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[100px] bg-white border-b border-zinc-200 transition-all duration-300 ease-in-out z-40 ${
          isOpen ? 'opacity-100 translate-y-0 h-auto py-8 shadow-xl' : 'opacity-0 -translate-y-4 h-0 pointer-events-none'
        }`}
      >
        <div className="px-6 flex flex-col gap-5 text-center">
          <Link
            href="/dresses"
            onClick={() => setIsOpen(false)}
            className="text-[12px] font-bold tracking-[0.2em] uppercase py-2 text-zinc-900 border-b border-zinc-100"
          >
            New Gowns
          </Link>
          <Link
            href="/materials"
            onClick={() => setIsOpen(false)}
            className="text-[12px] font-bold tracking-[0.2em] uppercase py-2 text-zinc-900 border-b border-zinc-100"
          >
            Luxury Fabrics
          </Link>
          <button
            onClick={triggerBooking}
            className="text-[12px] font-bold tracking-[0.2em] uppercase py-2 text-zinc-900 border-b border-zinc-100 cursor-pointer"
          >
            Book Styling Session
          </button>
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="text-[12px] font-bold tracking-[0.2em] uppercase py-2 text-zinc-900"
          >
            Admin Control Panel
          </Link>
        </div>
      </div>
    </header>
  );
}
