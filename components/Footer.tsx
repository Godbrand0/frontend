'use client';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-zinc-900 text-zinc-400 pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* 1. NEWSLETTER SIGNUP ROW */}
        <div className="flex flex-col items-center text-center gap-4 mb-14 pb-12 border-b border-zinc-850">
          <span className="text-[11px] font-bold tracking-[0.25em] text-zinc-300 uppercase max-w-xl leading-relaxed">
            SIGN UP FOR EARLY ACCESS ON NEW RELEASES AND SAVE 10% ON YOUR FIRST ORDER
          </span>
          <div className="w-full max-w-md mt-2 flex items-center border-b border-zinc-600 focus-within:border-white transition-all py-1.5">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-transparent border-none text-white text-[12px] font-semibold tracking-widest placeholder-zinc-500 w-full focus:outline-none uppercase"
            />
            <button className="text-white text-[11px] font-bold tracking-widest uppercase ml-3 hover:text-zinc-300 cursor-pointer">
              SUBMIT
            </button>
          </div>
        </div>

        {/* 2. GRID COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14 text-center md:text-left">
          
          {/* Brand & Address Column */}
          <div className="flex flex-col gap-4">
            <span className="text-zinc-100 text-[12px] font-bold tracking-[0.3em] uppercase">
              QUEENZY COUTURE ®
            </span>
            <p className="text-[12px] leading-relaxed font-light text-zinc-400">
              12 Fashion Avenue, Victoria Island, <br />
              Lagos, Nigeria <br />
              <span className="block mt-2">atelier@queenzycouture.com</span>
              <span>+234 (0) 803 123 4567</span>
            </p>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col gap-4">
            <span className="text-zinc-100 text-[11px] font-bold tracking-[0.2em] uppercase">
              COLLECTIONS
            </span>
            <ul className="flex flex-col gap-2.5 text-[12px] font-light">
              <li>
                <Link href="/dresses" className="hover:text-white transition-colors">New Gowns</Link>
              </li>
              <li>
                <Link href="/materials" className="hover:text-white transition-colors">Premium Fabrics</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">Admin Portal</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service Column */}
          <div className="flex flex-col gap-4">
            <span className="text-zinc-100 text-[11px] font-bold tracking-[0.2em] uppercase">
              SERVICES
            </span>
            <ul className="flex flex-col gap-2.5 text-[12px] font-light">
              <li>
                <button 
                  onClick={() => {
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('open-booking-modal'));
                    }
                  }}
                  className="hover:text-white transition-colors cursor-pointer text-left w-full md:w-auto"
                >
                  Book Stylist Appointment
                </button>
              </li>
              <li>
                <span className="text-zinc-500">Custom Measurement Guides</span>
              </li>
              <li>
                <span className="text-zinc-500">Global Shipping & Delivery</span>
              </li>
            </ul>
          </div>

          {/* Social Columns */}
          <div className="flex flex-col gap-4">
            <span className="text-zinc-100 text-[11px] font-bold tracking-[0.2em] uppercase">
              SOCIALS
            </span>
            <ul className="flex flex-col gap-2.5 text-[12px] font-light">
              <li>
                <a href="https://instagram.com/queenzy_couture" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
              </li>
              <li>
                <a href="https://facebook.com/queenzy_couture" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
              </li>
              <li>
                <a href="https://pinterest.com/queenzy_couture" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Pinterest</a>
              </li>
            </ul>
          </div>

        </div>

        {/* 3. COPYRIGHT FOOTER */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500 tracking-wider">
          <div className="flex gap-4">
            <span className="hover:text-zinc-300 transition-colors cursor-pointer">PRIVACY POLICY</span>
            <span>/</span>
            <span className="hover:text-zinc-300 transition-colors cursor-pointer">TERMS OF SERVICE</span>
          </div>
          <div>
            &copy; {currentYear} QUEENZY COUTURE. ALL RIGHTS RESERVED.
          </div>
        </div>

      </div>
    </footer>
  );
}
