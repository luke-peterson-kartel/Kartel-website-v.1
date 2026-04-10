const LOGOS = [
  'Newell Brands',
  'MGM Resorts',
  'Hasbro',
  'Church & Dwight',
  'Energizer',
  'Spectrum Brands',
  'Reynolds Consumer',
  'Yankee Candle',
  'Rubbermaid',
  'Graco',
]

export function LogoMarquee() {
  // Duplicate the list for seamless looping
  const allLogos = [...LOGOS, ...LOGOS]

  return (
    <div className="relative border-y border-border-light bg-white overflow-hidden">
      {/* Label */}
      <div className="text-center pt-5 pb-2">
        <span className="font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-dim">
          Trusted by leading brands
        </span>
      </div>

      {/* Fade masks on edges */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div
          className="flex items-center gap-12 md:gap-16 py-4 md:py-5 w-max animate-marquee hover:[animation-play-state:paused]"
        >
          {allLogos.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="text-navy/30 text-[15px] md:text-[17px] font-medium tracking-tight whitespace-nowrap shrink-0 select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
