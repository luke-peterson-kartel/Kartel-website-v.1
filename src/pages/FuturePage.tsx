import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'

// ─── Data ────────────────────────────────────────────────────────────────────

const pains = [
  { now: 'Waiting days for a brief to move.', kartel: 'Brief submitted. Team activated same day.' },
  { now: 'Months trapped in production queues.', kartel: 'Assets delivered in days, not quarters.' },
  { now: 'A new vendor onboarded every project.', kartel: 'One platform, configured for your brand from day one.' },
  { now: 'Creative that never feeds back into strategy.', kartel: 'Every asset scored, optimized, and applied to the next job.' },
]

const pillars = [
  {
    index: '01',
    keyword: 'SPEED',
    headline: 'Days, not months.',
    body: 'Your creative is live in days — not trapped in a production queue for weeks. Team, tools, and workflows configured for your brand from day one. No migration. No change management. Ready to produce.',
    dark: true,
  },
  {
    index: '02',
    keyword: 'SCALE',
    headline: 'One idea becomes hundreds.',
    body: 'AI-powered workflows turn a single brief into assets across every channel, format, and audience segment — ads, video, social, e-commerce, ideation. Produced in days, not months. Your team owns creative direction. We handle the rest.',
    dark: false,
  },
  {
    index: '03',
    keyword: 'EFFICIENCY',
    headline: 'You brief it. We build it.',
    body: 'We own the entire production process — from brief to final asset. You define what you need. We assemble, produce, refine, and deliver. Works alongside your agencies and internal teams, not against them.',
    dark: true,
  },
  {
    index: '04',
    keyword: 'INTELLIGENCE',
    headline: 'Every job makes the next one better.',
    body: 'Performance data flows back into your system automatically. Creative is evaluated, optimized, and aligned to platform best practices on a rolling basis. The more you use Kartel, the more precisely it works for your brand.',
    dark: false,
  },
]

const stats = [
  { value: '72', unit: 'hrs', label: 'avg. first asset delivery' },
  { value: '100+', unit: '', label: 'formats from a single brief' },
  { value: '0', unit: '', label: 'vendor onboardings required' },
  { value: '4×', unit: '', label: 'faster than traditional production' },
]

// ─── Scroll-reveal hook ───────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('opacity-100', 'translate-y-0')
          el.classList.remove('opacity-0', 'translate-y-6')
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function RevealBlock({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-6 transition-all duration-700 ease-out ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function PillarRow({ pillar }: { pillar: (typeof pillars)[0] }) {
  const bg = pillar.dark ? 'bg-navy-deep' : 'bg-offwhite'
  const textMain = pillar.dark ? 'text-white' : 'text-navy'
  const textBody = pillar.dark ? 'text-white/55' : 'text-dim'
  const keywordColor = pillar.dark ? 'text-white/[0.04]' : 'text-navy/[0.05]'
  const indexColor = pillar.dark ? 'text-[#4d8fff]' : 'text-blue'
  const borderColor = pillar.dark ? 'border-white/[0.06]' : 'border-border-light'

  return (
    <section className={`${bg} border-b ${borderColor} relative overflow-hidden`}>
      {/* Giant keyword watermark */}
      <div
        className={`absolute left-0 top-1/2 -translate-y-1/2 font-sans font-medium select-none pointer-events-none leading-none ${keywordColor}`}
        style={{ fontSize: 'clamp(120px, 18vw, 240px)', letterSpacing: '-0.04em' }}
        aria-hidden="true"
      >
        {pillar.keyword}
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-20 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: index + keyword */}
          <RevealBlock>
            <div className={`font-mono text-[11px] tracking-[0.18em] uppercase ${indexColor} mb-5`}>
              {pillar.index}
            </div>
            <div
              className={`font-sans font-medium leading-none tracking-tight ${textMain}`}
              style={{ fontSize: 'clamp(52px, 7vw, 88px)' }}
            >
              {pillar.keyword}
            </div>
          </RevealBlock>

          {/* Right: headline + body */}
          <RevealBlock delay={120}>
            <h2
              className={`font-sans font-light leading-[1.15] tracking-tight ${textMain} mb-5`}
              style={{ fontSize: 'clamp(22px, 2.4vw, 32px)' }}
            >
              {pillar.headline}
            </h2>
            <p className={`text-[15px] leading-relaxed ${textBody}`}>{pillar.body}</p>
          </RevealBlock>
        </div>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function FuturePage() {
  return (
    <div className="min-h-screen">

      {/* ═══ HERO ═══ */}
      <section className="bg-navy-deep min-h-[90vh] flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(30,77,183,.22) 0%, transparent 70%)',
          }}
        />
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.025) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative max-w-[900px] mx-auto">
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: '0ms' }}>
            <SectionEyebrow variant="dark" className="mb-8 justify-center flex">
              Kartel — A New Model for Creative Production
            </SectionEyebrow>
          </div>

          <h1
            className="opacity-0 animate-fade-up font-sans font-light text-white tracking-tight leading-[1.1] mb-8"
            style={{
              fontSize: 'clamp(38px, 5.5vw, 72px)',
              animationDelay: '100ms',
            }}
          >
            What does the future of creative production look like?
          </h1>

          <p
            className="opacity-0 animate-fade-up text-white/50 leading-relaxed mb-12 max-w-[560px] mx-auto"
            style={{ fontSize: 'clamp(15px, 1.5vw, 18px)', animationDelay: '200ms' }}
          >
            The technology exists. The question is whether your production model is ready to use it.
          </p>

          <div className="opacity-0 animate-fade-up flex items-center justify-center" style={{ animationDelay: '300ms' }}>
            <a
              href="#contrast"
              className="inline-flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors duration-200 group"
            >
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase">See what's possible</span>
              <svg
                className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-200"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M10 4v12M4 10l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ RIGHT NOW vs. WITH KARTEL ═══ */}
      <section id="contrast" className="bg-offwhite border-b border-border-light">
        <div className="max-w-[1200px] mx-auto px-6 md:px-20 py-20 md:py-28">
          <RevealBlock className="mb-16">
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-blue mb-4">Where are you stuck today?</p>
            <h2
              className="font-sans font-light text-navy tracking-tight leading-[1.15]"
              style={{ fontSize: 'clamp(26px, 3vw, 40px)' }}
            >
              The gap between where creative production is — and where it needs to be.
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            {/* Left: Right now */}
            <RevealBlock delay={80}>
              <div className="bg-white border border-border-light rounded-2xl p-8 md:p-10 h-full">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-red mb-6">
                  Right now, your team is...
                </div>
                <ul className="space-y-5">
                  {pains.map((p, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-red/10 flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-red" viewBox="0 0 10 10" fill="none">
                          <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span className="text-[14px] leading-snug text-dim line-through decoration-red/30">{p.now}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>

            {/* Right: With Kartel */}
            <RevealBlock delay={180}>
              <div className="bg-navy border border-navy-deep rounded-2xl p-8 md:p-10 h-full">
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#4d8fff] mb-6">
                  With Kartel, instead...
                </div>
                <ul className="space-y-5">
                  {pains.map((p, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-blue/20 flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-[#4d8fff]" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2.5 2.5L8 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-[14px] leading-snug text-white/70">{p.kartel}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ═══ FOUR PILLARS ═══ */}
      {pillars.map((pillar) => (
        <PillarRow key={pillar.index} pillar={pillar} />
      ))}

      {/* ═══ STATS STRIP ═══ */}
      <section className="bg-navy border-b border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-20 py-16 md:py-20">
          <RevealBlock className="mb-12 text-center">
            <SectionEyebrow variant="dark" className="justify-center flex">
              What this looks like in practice
            </SectionEyebrow>
          </RevealBlock>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <RevealBlock key={i} delay={i * 80} className="text-center">
                <div
                  className="font-sans font-light text-white tracking-tight leading-none mb-2"
                  style={{ fontSize: 'clamp(36px, 4.5vw, 56px)' }}
                >
                  {stat.value}
                  {stat.unit && <span className="text-[#4d8fff] ml-1">{stat.unit}</span>}
                </div>
                <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/35 leading-snug">
                  {stat.label}
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CLOSING CTA ═══ */}
      <section className="bg-navy-deep">
        <div className="max-w-[1200px] mx-auto px-6 md:px-20 py-24 md:py-32 text-center">
          <RevealBlock>
            <SectionEyebrow variant="dark" className="justify-center flex mb-6">
              Ready to move
            </SectionEyebrow>
            <h2
              className="font-sans font-light text-white tracking-tight leading-[1.1] mb-6 max-w-[640px] mx-auto"
              style={{ fontSize: 'clamp(30px, 3.5vw, 48px)' }}
            >
              Start with one project. See how fast things move.
            </h2>
            <p className="text-white/45 text-[15px] leading-relaxed mb-10 max-w-[440px] mx-auto">
              No RFP. No long onboarding. Submit a brief and we configure your platform, team, and workflow in days.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="white" href="mailto:hello@kartel.ai">
                Request a conversation
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
              <Button variant="ghost" href="/platform">
                Explore the platform
              </Button>
            </div>
          </RevealBlock>
        </div>
      </section>

    </div>
  )
}
