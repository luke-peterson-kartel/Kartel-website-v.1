import { useState } from 'react'
import { products } from '@/content/media'
import type { FeatureItem } from '@/content/media'
import { FeatureModal } from '@/components/platform/FeatureModal'

export function PlatformPage() {
  const [activeFeature, setActiveFeature] = useState<FeatureItem | null>(null)

  return (
    <main className="pt-16">

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-13 py-30 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(30,77,183,.18) 0%, transparent 70%)' }} />
        <div className="relative">
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#4d8fff] mb-6 opacity-0 animate-fade-up" style={{ animationDelay: '.1s' }}>
            The Kartel Platform
          </div>
          <h1 className="text-[clamp(44px,7vw,86px)] font-light tracking-tighter leading-[1.05] text-white mb-0 opacity-0 animate-fade-up" style={{ animationDelay: '.2s' }}>
            <span className="block">One platform.</span>
            <span className="block">One system.</span>
            <span className="block text-white/[0.28]">Always learning.</span>
            <span className="block text-white/[0.28]">Always on.</span>
          </h1>
          <div className="w-px h-12 bg-white/[0.12] mx-auto my-9 opacity-0 animate-fade-up" style={{ animationDelay: '.4s' }} />
          <p className="text-[clamp(15px,1.6vw,18px)] font-light leading-[1.7] text-white/45 max-w-[520px] mx-auto opacity-0 animate-fade-up" style={{ animationDelay: '.5s' }}>
            Every brief, asset, and approval feeds a system that knows your brand better over time. Three connected layers. One seamless supply chain.
          </p>
        </div>
      </section>

      {/* ═══ LAYER SECTIONS ═══ */}
      {products.map((product, idx) => (
        <section
          key={product.id}
          id={product.id}
          className="relative py-24 md:py-30 px-6 md:px-13 overflow-hidden"
          style={{ background: idx % 2 === 0 ? '#0A1525' : '#080F1C' }}
        >
          {/* Dot grid texture */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.025) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }} />

          <div className="relative max-w-[1200px] mx-auto">

            {/* ── Copy + Device: 2-column layout ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-20">

              {/* Left: Copy */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-[10px] tracking-[0.1em] text-white/30 border border-white/[0.12] px-2.5 py-1 rounded">
                    Layer {product.layerNumber}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#4d8fff]">
                    {product.layerLabel}
                  </span>
                </div>

                <h2 className="text-[clamp(36px,5vw,56px)] font-light tracking-tight leading-[1.08] text-white mb-4">
                  {product.name.split(' ').slice(0, -1).join(' ')}<br />
                  <strong className="font-medium">{product.name.split(' ').pop()}</strong>
                </h2>

                <div className="font-mono text-[11px] tracking-[0.06em] text-white/30 mb-6">
                  {product.platformLabel}
                </div>

                <p className="text-[17px] font-medium text-white/90 leading-snug mb-4 max-w-[500px]">
                  {product.tagline}
                </p>

                <p className="text-[14px] text-white/45 leading-[1.75] mb-8 max-w-[520px]">
                  {product.body}
                </p>

                {/* Feature bullets */}
                <div className="flex flex-col gap-4">
                  {product.featureBullets.map((bullet) => (
                    <div key={bullet.title} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#4d8fff] mt-2 shrink-0" />
                      <p className="text-[13px] text-white/50 leading-[1.65]">
                        <strong className="text-white/80 font-medium">{bullet.title}</strong> — {bullet.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Device mockup */}
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-[40px] blur-[80px] opacity-30 -z-10"
                  style={{ background: 'rgba(30,77,183,.2)' }}
                />
                <div className="relative">
                  {/* iMac frame */}
                  <div className="bg-[#1a1a2e] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
                    <div className="bg-[#2a2a3e] h-7 flex items-center px-3 gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <img
                      src={product.heroImage.src}
                      alt={product.heroImage.alt}
                      className="w-full block"
                      loading="lazy"
                    />
                  </div>
                  <div className="h-3 bg-gradient-to-b from-[#2a2a3e] to-[#1a1a2e] rounded-b-xl flex items-center justify-center">
                    <div className="w-10 h-0.5 bg-white/10 rounded-full" />
                  </div>

                  {/* iPhone (CIP only — dual device) */}
                  {product.secondaryImage && (
                    <div className="absolute -right-4 -bottom-4 w-[26%] bg-[#1a1a2e] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                      <div className="bg-[#2a2a3e] h-4 flex items-center justify-center">
                        <span className="w-8 h-1 rounded-full bg-[#333]" />
                      </div>
                      <img
                        src={product.secondaryImage.src}
                        alt={product.secondaryImage.alt}
                        className="w-full block"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ── Feature strip ── */}
            <div>
              <div className="flex items-baseline justify-between mb-5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/30">Explore the platform</span>
                <span className="font-mono text-[10px] tracking-[0.06em] text-white/20">Click any feature to expand</span>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {product.features.map((feature) => (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(feature)}
                    className="flex-shrink-0 w-52 bg-white/[0.04] border border-white/[0.08] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-white/15 text-left"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={feature.image.src}
                        alt={feature.image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3">
                      <div className="text-[13px] font-medium text-white mb-0.5">{feature.title}</div>
                      <div className="text-[10px] text-white/40 font-mono tracking-wide">{feature.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </section>
      ))}

      {/* ═══ CTA STRIP ═══ */}
      <section className="bg-blue py-24 md:py-32 px-6 md:px-13 text-center">
        <h2 className="text-[clamp(28px,4vw,48px)] font-light text-white tracking-tight leading-[1.15] mb-4">
          See the platform in action.<br />
          <strong className="font-medium">Start with one project.</strong>
        </h2>
        <p className="text-[15px] text-white/50 leading-relaxed max-w-[520px] mx-auto mb-10">
          No full commitment required. Start where your supply chain hurts most and scale from there.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <a href="#" className="inline-flex items-center gap-2 bg-white text-navy text-[15px] font-medium px-8 py-4 rounded-xl no-underline tracking-tight transition-all hover:opacity-92 hover:-translate-y-px">
            Request a demo
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="/" className="inline-flex items-center gap-2 text-[15px] text-white/60 px-6 py-4 rounded-xl no-underline border border-white/20 transition-all hover:border-white/40 hover:text-white/85">
            Back to overview
          </a>
        </div>
      </section>

      {/* ═══ Feature Modal ═══ */}
      {activeFeature && (
        <FeatureModal
          isOpen={!!activeFeature}
          onClose={() => setActiveFeature(null)}
          image={activeFeature.image.src}
          alt={activeFeature.image.alt}
          platform={activeFeature.platform}
          title={activeFeature.title}
          description={activeFeature.description}
          tags={activeFeature.tags}
        />
      )}
    </main>
  )
}
