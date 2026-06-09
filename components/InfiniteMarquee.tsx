'use client';

const CATEGORY_TICKER = [
  { name: 'Gowns', count: 34 },
  { name: 'Fabrics', count: 48 },
  { name: 'Bespoke', count: 19 },
  { name: 'Bridal', count: 8 },
  { name: 'Velvet', count: 15 },
  { name: 'Silks', count: 22 },
  { name: 'Lace', count: 12 },
];

export default function InfiniteMarquee() {
  // Loop multiple times for seamless scrolling
  const tickerItems = [
    ...CATEGORY_TICKER,
    ...CATEGORY_TICKER,
    ...CATEGORY_TICKER,
    ...CATEGORY_TICKER,
    ...CATEGORY_TICKER,
  ];

  return (
    <div className="w-full bg-[#cbd2c7] border-y border-zinc-900/10 py-6 overflow-hidden relative">
      <div className="flex w-full overflow-x-hidden">
        {/* Scrolling tape */}
        <div className="flex animate-marquee-loop whitespace-nowrap gap-16 select-none">
          {tickerItems.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-4xl md:text-5xl font-black uppercase tracking-widest text-zinc-900/15 hover:text-zinc-900 transition-colors duration-300 font-sans cursor-default">
                {item.name}
              </span>
              <span className="text-[14px] md:text-[16px] font-bold text-zinc-900/30 align-super font-mono">
                ({item.count})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
