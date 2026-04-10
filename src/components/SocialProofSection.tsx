import { useState, useEffect } from 'react'

const logos = [
  { src: '/images/logos/fox.png', alt: 'Fox Entertainment' },
  { src: '/images/logos/newell.png', alt: 'Newell Brands' },
  { src: '/images/logos/netflix.png', alt: 'Netflix' },
  { src: '/images/logos/coleman.png', alt: 'Coleman' },
  { src: '/images/logos/contigo.png', alt: 'Contigo' },
  { src: '/images/logos/bubba.png', alt: 'Bubba' },
  { src: '/images/logos/warner.png', alt: 'Warner Music Group' },
  { src: '/images/logos/lidl.png', alt: 'Lidl' },
  { src: '/images/logos/vidmob.png', alt: 'VidMob' },
]

export function SocialProofSection() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <section className="flex flex-col md:flex-row min-h-0">

        {/* ── LEFT: Logos ── */}
        <div className="w-full md:w-[58%] bg-navy px-10 md:px-16 py-12 md:py-14 flex flex-col justify-between border-b border-white/[0.06] md:border-b-0 md:border-r md:border-white/[0.06]">
          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/25 mb-8">
            Trusted By
          </p>
          {/* Logo grid — constrain logo heights for visual consistency */}
          <div className="grid grid-cols-3 gap-x-8 gap-y-7 items-center flex-1">
            {logos.map((logo) => (
              <div key={logo.alt} className="flex items-center h-8">
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-full w-auto max-w-[110px] object-contain object-left opacity-40 hover:opacity-75 transition-opacity duration-200"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: CBS Press ── */}
        <div className="w-full md:w-[42%] bg-[#F9FAFB] px-10 md:px-14 py-12 md:py-14 flex flex-col gap-5">

          {/* Header row */}
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-dim">As Seen On</p>
            <span className="font-mono text-[9px] tracking-[0.1em] uppercase text-muted border border-border-light rounded px-2 py-1">Press</span>
          </div>

          {/* CBS branding — text treatment, not relying on image dimensions */}
          <div className="flex items-center gap-3 pb-4 border-b border-border-light">
            <img
              src="/images/cbs-logo.jpg"
              alt="CBS Sunday Morning"
              className="h-10 w-auto object-contain rounded"
            />
            <div>
              <div className="text-[13px] font-medium text-navy tracking-tight">CBS Sunday Morning</div>
              <div className="text-[11px] text-dim">National Broadcast · Feature Interview</div>
            </div>
          </div>

          {/* Video thumbnail */}
          <button
            onClick={() => setOpen(true)}
            className="relative rounded-xl overflow-hidden w-full group cursor-pointer border border-border-light hover:border-blue/30 transition-all duration-200 shadow-sm hover:shadow-md"
            style={{ aspectRatio: '16/9' }}
          >
            <img
              src="/images/cbs-thumbnail.png"
              alt="CBS Sunday Morning — Kartel AI interview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-0.5">
                  <path d="M5 3.5l8 4.5-8 4.5V3.5z" fill="#0F1D3A"/>
                </svg>
              </div>
            </div>
          </button>

          {/* Quote */}
          <p className="text-[12px] text-dim leading-relaxed italic">
            "The future of creative production is here." — Kartel CEO on AI, brands, and the creative supply chain.
          </p>

        </div>

      </section>

      {/* ── Video Modal ── */}
      {open && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-[900px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-9 right-0 flex items-center gap-1.5 text-white/40 hover:text-white transition-colors font-mono text-[10px] tracking-[0.15em] uppercase"
            >
              Close
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            <div className="aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl">
              <video src="/videos/cbs-interview.mp4" controls autoPlay className="w-full h-full" />
            </div>

            <div className="mt-4 flex items-center gap-3">
              <img src="/images/cbs-logo.jpg" alt="CBS Sunday Morning" className="h-5 w-auto object-contain rounded opacity-60" />
              <span className="text-white/30 text-[10px] font-mono tracking-[0.12em] uppercase">CBS Sunday Morning News · Kartel AI</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
