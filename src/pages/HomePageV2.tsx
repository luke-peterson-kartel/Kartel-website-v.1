import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/config/routes'
import { TransformVisual } from '@/components/TransformVisual'
import { SocialProofSection } from '@/components/SocialProofSection'

// ─── Inline SVG icons ───

const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ArrowDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 2v10M3 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 4.5l5 5 5-5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const LayerConnector = () => (
  <div className="flex justify-center py-0.5">
    <svg width="10" height="18" viewBox="0 0 10 18" fill="none" className="opacity-20">
      <path d="M5 0v12M1 8l4 8 4-8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
)

const TeaserArrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-muted transition-all duration-200 group-hover:text-blue group-hover:translate-x-1 shrink-0">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

// ─── Data ───

const pillars = [
  {
    num: '01',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="3" width="6" height="6" rx="1.5" fill="#1E4DB7"/>
        <rect x="11" y="3" width="6" height="6" rx="1.5" fill="#1E4DB7" opacity=".4"/>
        <rect x="3" y="11" width="6" height="6" rx="1.5" fill="#1E4DB7" opacity=".4"/>
        <rect x="11" y="11" width="6" height="6" rx="1.5" fill="#1E4DB7" opacity=".2"/>
      </svg>
    ),
    title: 'Simplify your system',
    body: "Through our platform orchestration and creative engineers, we optimize every part of your creative production. From brief submission, team and task management, asset generation, variant delivery, and performance feedback — all in a single connected system. No fragmentation. No handoff gaps. No tools that don't talk to each other.",
    tags: ['Unified Platform', 'Project Orchestration', 'Client Portal', 'Brand Governance', 'Team Building', 'Task Sequencing', 'Production Tracking', 'Tool Management', 'Agent Deployment', 'Model Training'],
  },
  {
    num: '02',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="#1E4DB7" strokeWidth="1.5"/>
        <path d="M7 10l2 2 4-4" stroke="#1E4DB7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Amplify your creative',
    body: "Your creative direction doesn't shrink — it multiplies. One idea becomes dozens of brand-accurate expressions across every channel, market, format, and audience segment. You still orchestrate. We execute.",
    tags: ['Production Team', 'Generative Team', 'Creative Engineers', 'Generative Workflows & AI Agents'],
  },
  {
    num: '03',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 16l4-8 4 4 4-8" stroke="#1E4DB7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Get smarter every job',
    body: 'Every engagement trains your brand model. Performance data flows back in. Brand accuracy improves. The system compounds — outputs get faster, more precise, and more native to your brand with every production cycle.',
    tags: ['Data Management', 'Performance Tracking', 'Model Training', 'Agentic Agents', 'Custom Workflows', 'Always Learning'],
  },
]

const steps = [
  {
    num: '01',
    title: 'Submit a project',
    body: 'A brief, a campaign, performance data, or just update a piece of existing. Start at the brand level, division level, product line, or campaign. We can start wherever is easiest for you.',
  },
  {
    num: '02',
    title: 'We launch your platform and assign your team',
    body: "Kartel's orchestration layer routes your brief through the right tools, the right talent, and the right workflows — built specifically for your brand.",
  },
  {
    num: '03',
    title: 'Assets delivered and humans review',
    body: 'Brand-accurate creative across every channel and format. You review, direct, and select. We produce. Fast time-to-market, zero supply chain management on your side.',
  },
  {
    num: '04',
    title: 'System learns',
    body: 'Performance data feeds back in. Brand intelligence compounds. Each job makes the next one faster, smarter, and more precisely yours.',
  },
]

const stackLayers = [
  {
    title: 'Platform',
    desc: 'The client-facing command center — where brands submit briefs, track production, and access every output in one place.',
    badge: 'CIP',
    body: "The Client Intelligence Platform (CIP) is the client's window into the entire supply chain. Submit projects and briefs at any level — parent brand, division, product line, or individual campaign. Track progress, review outputs, and manage feedback without ever touching the production layer beneath it. Brand governance, usage analytics, and performance data all live here.",
    pills: ['Project submission', 'Brief management', 'Asset delivery', 'Brand governance', 'Performance dashboard', 'Usage analytics', 'Multi-brand hierarchy'],
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="2" width="6" height="6" rx="1.5" fill="rgba(255,255,255,.9)"/>
        <rect x="10" y="2" width="6" height="6" rx="1.5" fill="rgba(255,255,255,.9)"/>
        <rect x="2" y="10" width="6" height="6" rx="1.5" fill="rgba(255,255,255,.9)"/>
        <rect x="10" y="10" width="6" height="6" rx="1.5" fill="rgba(255,255,255,.35)"/>
      </svg>
    ),
    headerBg: 'rgba(30,77,183,.88)',
    bg: 'rgba(30,77,183,.15)',
  },
  {
    title: 'Orchestration',
    desc: 'The engine room — routes every brief through the right workflows, models, and talent automatically. No human routing required.',
    badge: 'GP · IPP',
    body: 'Built on AWS serverless infrastructure, the Internal Production Platform (IPP) and Generative Platform (GP) handle all task sequencing, model routing, and workflow automation. A brief enters the platform and is automatically broken into tasks, assigned to the right combination of agents and talent, sequenced for production, and tracked through to delivery. Agentic agents run 24/7 across the production pipeline.',
    pills: ['Task sequencing', 'Model routing', 'Agentic agents', 'Workflow automation', 'AWS serverless', 'API orchestration', 'Production tracking', '24/7 operation'],
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="4.5" r="2.5" stroke="rgba(255,255,255,.9)" strokeWidth="1.2"/>
        <circle cx="3.5" cy="13.5" r="2.5" stroke="rgba(255,255,255,.9)" strokeWidth="1.2"/>
        <circle cx="14.5" cy="13.5" r="2.5" stroke="rgba(255,255,255,.9)" strokeWidth="1.2"/>
        <path d="M9 7L3.5 11M9 7L14.5 11" stroke="rgba(255,255,255,.55)" strokeWidth="1"/>
      </svg>
    ),
    headerBg: 'rgba(30,77,183,.58)',
    bg: 'rgba(30,77,183,.1)',
  },
  {
    title: 'Teams & Talent',
    desc: 'Human creative intelligence directing the machine — creative engineers, generative artists, and production specialists who know how to get the best from every tool.',
    badge: 'Human + AI',
    body: "Kartel's creative talent is embedded inside the supply chain — not separate from it. Creative Engineers direct generative output and maintain brand accuracy. Production specialists manage quality and delivery pipelines. Generative artists push the tools beyond their defaults to produce work that's genuinely brand-native. ML engineers tune models and maintain training pipelines. You never need to source, hire, or manage this team — they come with the system.",
    pills: ['Creative Engineers', 'Generative artists', 'Production specialists', 'ML engineers', 'Prompt engineering', 'Quality control', 'Brand direction'],
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="6.5" r="3" stroke="rgba(255,255,255,.85)" strokeWidth="1.2"/>
        <path d="M3 16c0-2.8 2.686-4.5 6-4.5s6 1.7 6 4.5" stroke="rgba(255,255,255,.85)" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    headerBg: 'rgba(30,77,183,.34)',
    bg: 'rgba(30,77,183,.07)',
  },
  {
    title: 'Tools & Agents',
    desc: "The best generative infrastructure in the market, connected and controlled — not a toolkit you manage, but a production system that runs for you.",
    badge: 'LLM · Image · Video',
    body: "Kartel integrates and operates the leading generative AI tools — ComfyUI, LLMs, image and video generation models, and custom pipelines — connected through MCP and our agent network (KLAW). You don't select tools, manage APIs, or absorb model updates. The tool layer is maintained, upgraded, and optimized by our engineering team continuously. Your brief hits the platform; the right tools fire automatically.",
    pills: ['ComfyUI', 'LLM models', 'Image generation', 'Video generation', 'Agentic agents (KLAW)', 'MCP integrations', 'Custom pipelines', 'API layer'],
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="10" width="3.5" height="6" rx="1" fill="rgba(255,255,255,.7)"/>
        <rect x="7.25" y="6" width="3.5" height="10" rx="1" fill="rgba(255,255,255,.7)"/>
        <rect x="12.5" y="2" width="3.5" height="14" rx="1" fill="rgba(255,255,255,.7)"/>
      </svg>
    ),
    headerBg: 'rgba(30,77,183,.2)',
    bg: 'rgba(30,77,183,.05)',
  },
  {
    title: 'Data & Model Training',
    desc: 'The compounding advantage — brand data, performance signals, and usage patterns continuously train custom models that get more accurate and more native to your brand over time.',
    badge: 'Brand Intelligence',
    body: "Every job enriches your brand model. Performance data from VidMob and other sources flows back into the training layer — so Kartel learns what performs, what's on-brand, and what resonates with each audience segment. Brand data, governance rules, and usage patterns are encoded as custom training inputs. The result: outputs that get faster, more precise, and more distinctly yours with every engagement. This is the compounding moat that no one else in the market offers.",
    pills: ['Custom brand models', 'Performance data loops', 'Brand accuracy training', 'Governance encoding', 'Usage pattern learning', 'Segment intelligence', 'Continuous improvement', 'Zero data leakage'],
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <ellipse cx="9" cy="5" rx="6" ry="2.5" stroke="rgba(255,255,255,.65)" strokeWidth="1.2"/>
        <path d="M3 5v4c0 1.38 2.686 2.5 6 2.5S15 10.38 15 9V5" stroke="rgba(255,255,255,.65)" strokeWidth="1.2"/>
        <path d="M3 9v4c0 1.38 2.686 2.5 6 2.5S15 14.38 15 13V9" stroke="rgba(255,255,255,.45)" strokeWidth="1.2"/>
      </svg>
    ),
    headerBg: 'rgba(30,77,183,.1)',
    bg: 'rgba(30,77,183,.04)',
  },
]

const teaserLinks = [
  { num: '01', title: 'Client Intelligence Platform', sub: 'CIP · Client portal · Briefs · Approvals · Delivery calendar', hash: '#cip', img: '/images/cip_dashboard.png' },
  { num: '02', title: 'Internal Production Orchestrator', sub: 'IPO · Team · Tasks · Costs · Analytics · Media library', hash: '#ipo', img: '/images/ipo_client.png' },
  { num: '03', title: 'Generative Platform', sub: 'GP · Canvas · Video · Nodes · Editor · Audio synthesis', hash: '#gp', img: '/images/gp_canvas.png' },
]

// ─── Component ───

export function HomePageV2() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null)
  const [teaserImg, setTeaserImg] = useState('/images/cip_dashboard.png')

  return (
    <main className="pt-16">

      {/* ═══ HERO ═══ */}
      <section className="flex flex-col md:flex-row min-h-[calc(100vh-64px)]">

        {/* Left: Video (65%) */}
        <div className="relative w-full md:w-[65%] min-h-[55vw] md:min-h-0 bg-[#080E1C] overflow-hidden order-2 md:order-1">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/hero.mov" type="video/quicktime" />
            <source src="/videos/hero.mov" type="video/mp4" />
          </video>
          {/* Dark vignette overlay — bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          {/* Logo bottom-left */}
          <div className="absolute bottom-6 left-6 opacity-0 animate-fade-up" style={{ animationDelay: '.3s' }}>
            <svg width="120" height="28" viewBox="0 0 120 28" fill="none">
              <text x="0" y="22" fontFamily="DM Sans, sans-serif" fontWeight="500" fontSize="20" fill="white" letterSpacing="-0.02em">KARTEL</text>
            </svg>
          </div>
          {/* Video placeholder shown when no video file */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center opacity-20">
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-white mb-2">Drop hero.mp4 in</div>
              <div className="font-mono text-[10px] text-white/50">/public/videos/hero.mp4</div>
            </div>
          </div>
        </div>

        {/* Right: Copy panel (35%) */}
        <div className="relative w-full md:w-[35%] bg-[#050C1A] flex flex-col justify-between px-8 md:px-10 py-10 md:py-14 order-1 md:order-2 border-l border-white/[0.06]">

          {/* Top: eyebrow */}
          <div className="opacity-0 animate-fade-up" style={{ animationDelay: '.1s' }}>
            <div className="flex items-center gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue shrink-0" />
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-blue">
                AI Creative Supply Chain
              </span>
            </div>
          </div>

          {/* Middle: main copy */}
          <div className="flex flex-col gap-6 py-10 md:py-0">
            <h1
              className="text-[clamp(32px,3.2vw,52px)] font-light leading-[1.08] tracking-tight text-white opacity-0 animate-fade-up"
              style={{ animationDelay: '.2s' }}
            >
              We scale creative production
              <span className="block">for global brands.</span>
            </h1>

            <div className="w-8 h-0.5 bg-white/20 opacity-0 animate-fade-up" style={{ animationDelay: '.3s' }} />

            <p
              className="text-[clamp(15px,1.4vw,19px)] font-light leading-snug text-white/60 opacity-0 animate-fade-up"
              style={{ animationDelay: '.35s' }}
            >
              AI Infrastructure.<br />
              Compounding Performance.
            </p>

            <p className="text-[13px] leading-[1.8] text-white/40 max-w-[340px] opacity-0 animate-fade-up" style={{ animationDelay: '.45s' }}>
              Kartel builds the tools, assembles the talent, orchestrates the workflows,
              and operates your platform. We deliver brand-accurate creative across every channel.
            </p>

            <div className="flex items-center gap-4 flex-wrap opacity-0 animate-fade-up" style={{ animationDelay: '.55s' }}>
              <a href="#contact" className="inline-flex items-center gap-2 bg-white text-navy text-sm font-medium px-6 py-3 rounded-[10px] no-underline tracking-tight transition-all duration-200 hover:bg-blue hover:text-white hover:-translate-y-px">
                See Demo <ArrowRight />
              </a>
              <a href="#how" className="inline-flex items-center gap-1.5 text-sm text-white/40 no-underline py-3 transition-colors hover:text-white/80">
                Explore the Product <ArrowDown />
              </a>
            </div>
          </div>

          {/* Bottom: stats */}
          <div className="pt-8 border-t border-white/[0.08] grid grid-cols-2 gap-x-6 gap-y-5 opacity-0 animate-fade-up" style={{ animationDelay: '.7s' }}>
            {[
              { label: 'Cheaper', value: '1→50+', desc: 'outputs per brief' },
              { label: 'Faster', value: '3×', desc: 'faster to market' },
              { label: 'Intelligent', value: 'Brand-native', desc: 'trained on your creative' },
              { label: 'Performant', value: 'Insight to Action', desc: 'data feeds back automatically' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-0.5">
                <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-blue mb-0.5">{s.label}</span>
                <span className="font-mono text-[15px] font-medium text-white tracking-tight leading-tight">{s.value}</span>
                <span className="text-[10px] text-white/35 tracking-wide leading-snug">{s.desc}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ═══ LOGO MARQUEE ═══ */}
      <SocialProofSection />

      {/* ═══ SUPPLY CHAIN SECTION ═══ */}
      <section className="bg-offwhite py-20 md:py-28 px-6 md:px-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">

          {/* Left: copy */}
          <div>
            <h2 className="text-[clamp(32px,4.5vw,56px)] font-medium text-navy tracking-tight leading-[1.08] mb-6">
              Your AI creative supply chain, built and operated
            </h2>
            <p className="text-[16px] text-dim leading-[1.75] mb-10 max-w-[520px]">
              Kartel builds the tools, assembles the talent, orchestrates the workflows, and operates the platform. You submit a brief. We deliver brand-accurate creative across every channel.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <a href="#contact" className="inline-flex items-center gap-2 bg-blue text-white text-sm font-medium px-7 py-3.5 rounded-[10px] no-underline tracking-tight transition-all duration-200 hover:opacity-90 hover:-translate-y-px">
                Start a pilot
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#platform" className="inline-flex items-center gap-2 text-sm font-medium text-navy px-6 py-3.5 rounded-[10px] no-underline border border-border-light transition-all duration-200 hover:border-navy/30">
                See demos
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Creative Stack card */}
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-[440px] bg-navy-deep rounded-2xl p-8 shadow-[0_16px_64px_rgba(15,29,58,.2)]">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/35 text-center mb-6">
                The Creative Stack
              </div>

              <div className="flex flex-col gap-3">
                {/* Platform */}
                <div className="flex items-center gap-4 bg-blue/80 rounded-xl px-5 py-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <rect x="3" y="3" width="6" height="6" rx="1.5" fill="white"/>
                      <rect x="11" y="3" width="6" height="6" rx="1.5" fill="white" opacity=".5"/>
                      <rect x="3" y="11" width="6" height="6" rx="1.5" fill="white" opacity=".5"/>
                      <rect x="11" y="11" width="6" height="6" rx="1.5" fill="white" opacity=".3"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-white">Platform</div>
                    <div className="text-[11px] text-white/50 mt-0.5">Kartel OS — proprietary creative infrastructure</div>
                  </div>
                </div>

                {/* Orchestration */}
                <div className="flex items-center gap-4 bg-blue/60 rounded-xl px-5 py-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="5" r="2.5" stroke="white" strokeWidth="1.2"/>
                      <circle cx="4" cy="15" r="2.5" stroke="white" strokeWidth="1.2"/>
                      <circle cx="16" cy="15" r="2.5" stroke="white" strokeWidth="1.2"/>
                      <path d="M10 7.5L4 12.5M10 7.5L16 12.5" stroke="white" strokeWidth="1" opacity=".5"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-white">Orchestration</div>
                    <div className="text-[11px] text-white/50 mt-0.5">Workflow automation, model routing &amp; task sequencing</div>
                  </div>
                </div>

                {/* Talent */}
                <div className="flex items-center gap-4 bg-blue/40 rounded-xl px-5 py-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="7" r="3" stroke="white" strokeWidth="1.2"/>
                      <path d="M4 17c0-2.8 2.7-4.5 6-4.5s6 1.7 6 4.5" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-white">Talent</div>
                    <div className="text-[11px] text-white/50 mt-0.5">AI artists, prompt engineers &amp; creative directors</div>
                  </div>
                </div>

                {/* Tools */}
                <div className="flex items-center gap-4 bg-blue/25 rounded-xl px-5 py-4">
                  <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M10 3v14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M6 7l4-4 4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-white">Tools</div>
                    <div className="text-[11px] text-white/50 mt-0.5">Models, Agents, APIs &amp; Workflows</div>
                  </div>
                </div>
              </div>

              <div className="font-mono text-[9px] tracking-[0.12em] text-white/20 text-center mt-6">
                Every layer. One company. Zero dependencies.
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══ THREE PILLARS ═══ */}
      <section id="how" className="bg-white py-25 px-6 md:px-20 border-t border-border-light">
        <div className="max-w-[560px] mb-16">
          <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-blue mb-4">What Kartel does</div>
          <h2 className="text-[clamp(28px,3vw,40px)] font-light leading-[1.1] tracking-tight text-navy">
            With one project.<br /><strong className="font-medium">Your entire creative supply chain moves.</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-border-light rounded-2xl overflow-hidden">
          {pillars.map((p) => (
            <div key={p.num} className="bg-white p-10 flex flex-col gap-4 transition-colors hover:bg-offwhite">
              <span className="font-mono text-[11px] text-muted">{p.num}</span>
              <div className="w-10 h-10 rounded-[10px] bg-blue-pale flex items-center justify-center">
                {p.icon}
              </div>
              <h3 className="text-lg font-medium text-navy tracking-tight leading-tight">{p.title}</h3>
              <p className="text-[13px] leading-[1.7] text-dim">{p.body}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-border-light">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-pale text-blue tracking-wide">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PROBLEMS SECTION ═══ */}
      <section className="bg-offwhite py-24 md:py-28 px-6 md:px-20">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[clamp(30px,4vw,48px)] font-light text-navy tracking-tight leading-[1.1] text-center mb-16">
            Do these problems sound familiar?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Card 1 */}
            <div className="flex flex-col">
              <div className="bg-navy rounded-2xl p-8 flex-1 flex flex-col">
                {/* Icon */}
                <div className="mb-8">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <path d="M8 20h8M20 20h8M32 20l-4-4M32 20l-4 4" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="14" cy="14" r="3" stroke="rgba(255,255,255,.5)" strokeWidth="1.5"/>
                    <circle cx="26" cy="26" r="3" stroke="rgba(255,255,255,.5)" strokeWidth="1.5"/>
                    <path d="M14 17v6h6" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                <h3 className="text-[20px] font-medium text-white leading-tight mb-4">
                  Market demands speed<br />and volume, but&hellip;
                </h3>

                <ul className="flex flex-col gap-3 mt-auto">
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    Creative chokepoints across agencies, internal teams, platforms, and production execution.
                  </li>
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    Off-the-shelf AI tools cannot &ldquo;fix&rdquo; the supply chain.
                  </li>
                </ul>
              </div>

              <div className="mt-4 px-2">
                <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-blue font-medium mb-2">Kartel&apos;s Solution</div>
                <p className="text-[13px] text-dim leading-[1.6]">
                  One orchestrated system that generates and delivers creative at the speed and volume the market demands — without adding headcount or tools.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col">
              <div className="bg-navy rounded-2xl p-8 flex-1 flex flex-col">
                <div className="mb-8">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <path d="M10 20h20" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M16 14l-6 6 6 6" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M24 14l6 6-6 6" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="20" y1="8" x2="20" y2="32" stroke="rgba(255,255,255,.15)" strokeWidth="1.5" strokeDasharray="2 3"/>
                  </svg>
                </div>

                <h3 className="text-[20px] font-medium text-white leading-tight mb-4">
                  You&apos;ve invested in<br />performance, but&hellip;
                </h3>

                <ul className="flex flex-col gap-3 mt-auto">
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    Systems don&apos;t talk. Platform algorithms optimize within silos.
                  </li>
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    Performance insights trail creative production.
                  </li>
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    No visibility or ownership across the full creative pipeline.
                  </li>
                </ul>
              </div>

              <div className="mt-4 px-2">
                <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-blue font-medium mb-2">Kartel&apos;s Solution</div>
                <p className="text-[13px] text-dim leading-[1.6]">
                  Direct performance control with transparent visibility across all channels — insights feed creative in real time, not after the campaign ends.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col">
              <div className="bg-navy rounded-2xl p-8 flex-1 flex flex-col">
                <div className="mb-8">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <path d="M12 20h6M22 20h6" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M18 14v12M22 14v12" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="10" cy="20" r="2" fill="rgba(255,255,255,.4)"/>
                    <circle cx="30" cy="20" r="2" fill="rgba(255,255,255,.4)"/>
                  </svg>
                </div>

                <h3 className="text-[20px] font-medium text-white leading-tight mb-4">
                  You have analytics and<br />insights, but&hellip;
                </h3>

                <ul className="flex flex-col gap-3 mt-auto">
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    Every tool, every agency, every campaign starts from scratch.
                  </li>
                  <li className="flex gap-2.5 text-[13px] text-white/50 leading-[1.6]">
                    <span className="text-blue mt-1 shrink-0">&bull;</span>
                    Gains don&apos;t accumulate. Learning doesn&apos;t compound.
                  </li>
                </ul>
              </div>

              <div className="mt-4 px-2">
                <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-blue font-medium mb-2">Kartel&apos;s Solution</div>
                <p className="text-[13px] text-dim leading-[1.6]">
                  A single system where insights, creative generation, and optimization feed into each other — creating compounding performance gains instead of hitting plateaus.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══ TRANSFORM VISUAL ═══ */}
      <TransformVisual />

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="bg-offwhite py-25 px-6 md:px-20">
        <div className="max-w-[560px] mb-16">
          <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-blue mb-4">How it works</div>
          <h2 className="text-[clamp(28px,3vw,40px)] font-light leading-[1.1] tracking-tight text-navy">
            Start with what you need.<br /><strong className="font-medium">Scale from there.</strong>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-7 left-10 right-10 h-px bg-border-light" />

          {steps.map((s) => (
            <div key={s.num} className="px-7 flex flex-col gap-4 relative">
              <div className="w-14 h-14 rounded-full bg-white border border-border-light flex items-center justify-center font-mono text-[13px] text-blue font-medium relative z-10">
                {s.num}
              </div>
              <h3 className="text-[15px] font-medium text-navy tracking-tight mt-5">{s.title}</h3>
              <p className="text-[13px] leading-[1.65] text-dim">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ THE STACK ═══ */}
      <section
        id="platform"
        className="relative py-25 px-6 md:px-20 overflow-hidden"
        style={{ background: '#0F1D3A' }}
      >
        {/* Dot grid bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.035) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="relative max-w-[760px] mx-auto">
          <div className="mb-13">
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#4d8fff] mb-3.5">The Kartel Stack</div>
            <h2 className="text-[clamp(28px,3vw,40px)] font-light leading-[1.1] tracking-tight text-white">
              One platform.<br /><strong className="font-medium">Custom built to help you operate your creative supply chain.</strong>
            </h2>
            <p className="text-sm text-white/[0.38] mt-3 leading-relaxed">
              From the client interface to the agentic agents, Kartel project orchestration is an end-to-end solution for the next generation of creative production. Click any layer to see what&apos;s inside.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            {stackLayers.map((layer, i) => (
              <div key={i}>
                <div
                  className="rounded-xl overflow-hidden cursor-pointer transition-colors"
                  style={{
                    background: layer.bg,
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderColor: activeLayer === i ? 'rgba(77,143,255,.6)' : 'transparent',
                  }}
                  onClick={() => setActiveLayer(activeLayer === i ? null : i)}
                >
                  {/* Header */}
                  <div
                    className="flex items-center gap-4.5 px-6 py-5 transition-all"
                    style={{ background: layer.headerBg }}
                  >
                    <div className={`w-[38px] h-[38px] rounded-[9px] flex items-center justify-center shrink-0 transition-colors ${activeLayer === i ? 'bg-white/[0.18]' : 'bg-white/10'}`}>
                      {layer.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-[15px] font-medium text-white tracking-tight mb-0.5">{layer.title}</div>
                      <div className="text-xs text-white/[0.42] leading-normal">{layer.desc}</div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-mono text-[9px] tracking-[0.08em] text-white/30 px-2 py-0.5 border border-white/[0.12] rounded whitespace-nowrap">
                        {layer.badge}
                      </span>
                      <div
                        className={`w-[18px] h-[18px] flex items-center justify-center transition-transform duration-250 ${
                          activeLayer === i ? 'rotate-180 opacity-70' : 'opacity-35'
                        }`}
                      >
                        <ChevronDown />
                      </div>
                    </div>
                  </div>

                  {/* Expand panel */}
                  <div
                    className="overflow-hidden transition-all duration-350"
                    style={{
                      maxHeight: activeLayer === i ? '500px' : '0px',
                      transitionTimingFunction: 'cubic-bezier(.4,0,.2,1)',
                    }}
                  >
                    <div className="px-6 pb-6 border-t border-white/[0.07]">
                      <p className="text-[13px] text-white/50 leading-[1.7] py-4">{layer.body}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {layer.pills.map((pill) => (
                          <span
                            key={pill}
                            className="font-mono text-[10px] tracking-[0.05em] px-3 py-1.5 rounded-md bg-white/[0.06] border border-white/10 text-white/55 transition-colors hover:bg-[rgba(77,143,255,.15)] hover:border-[rgba(77,143,255,.4)] hover:text-white/85"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {i < stackLayers.length - 1 && <LayerConnector />}
              </div>
            ))}
          </div>

          <div className="font-mono text-[10px] tracking-[0.12em] text-white/20 text-center mt-8 pt-6 border-t border-white/[0.07]">
            AI creative supply chain — fully owned &amp; operated · Every layer. One company. Zero dependencies.
          </div>
        </div>
      </section>

      {/* ═══ PLATFORM TEASER ═══ */}
      <section className="bg-white py-25 px-6 md:px-20 border-t border-border-light">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          {/* Copy side */}
          <div>
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-blue mb-4">The Platform</div>
            <h2 className="text-[clamp(28px,3vw,38px)] font-light tracking-tight leading-[1.12] text-navy mb-4">
              Three platforms.<br /><strong className="font-medium">One connected system.</strong>
            </h2>
            <p className="text-sm leading-7 text-dim mb-9">
              Each interface is custom built for the people who use it.
              Clients get a clean portal. Production gets a full orchestration suite.
              Engineers get a generative canvas. All connected. All real-time.
            </p>

            <div className="flex flex-col">
              {teaserLinks.map((link, i) => (
                <Link
                  key={link.num}
                  to={`${ROUTES.PLATFORM}${link.hash}`}
                  className={`group flex items-center justify-between py-4 no-underline transition-all hover:pl-2 ${
                    i === 0 ? 'border-t border-b border-border-light' : 'border-b border-border-light'
                  }`}
                  onMouseEnter={() => setTeaserImg(link.img)}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-[10px] text-muted tracking-[0.06em] w-6 shrink-0">{link.num}</span>
                    <div>
                      <div className="text-sm font-medium text-navy mb-0.5">{link.title}</div>
                      <div className="font-mono text-[10px] text-dim tracking-wide">{link.sub}</div>
                    </div>
                  </div>
                  <TeaserArrow />
                </Link>
              ))}
            </div>
          </div>

          {/* Preview window */}
          <Link
            to={ROUTES.PLATFORM}
            className="relative rounded-2xl overflow-hidden border border-border-light shadow-[0_8px_48px_rgba(15,29,58,.08)] aspect-[16/10] bg-[#0D1829] block transition-all duration-200 hover:shadow-[0_16px_64px_rgba(15,29,58,.14)] hover:-translate-y-0.5"
          >
            <img
              src={teaserImg}
              alt="Kartel Platform"
              className="w-full h-full object-cover object-[top_left] block transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(10,21,37,.7)] flex items-end p-5">
              <span className="inline-flex items-center gap-2 bg-white text-navy text-[13px] font-medium px-5 py-2.5 rounded-lg no-underline tracking-tight">
                Explore the platform
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5h9M7 2.5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══ CTA STRIP ═══ */}
      <section className="bg-navy py-20 px-6 md:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="max-w-[520px]">
          <h2 className="text-[clamp(26px,2.8vw,38px)] font-light text-white tracking-tight leading-[1.2] mb-3">
            Your creative is being held hostage<br />
            <strong className="font-medium">by your supply chain.</strong>
          </h2>
          <p className="text-sm text-white/45 leading-relaxed">
            Start with one project. Expand at your pace. No rip-and-replace —
            just a smarter system that grows with you.
          </p>
        </div>
        <div className="flex gap-3.5 shrink-0">
          <a href="#contact" className="inline-flex items-center gap-2 bg-white text-navy text-sm font-medium px-7 py-3.5 rounded-[10px] no-underline tracking-tight transition-all hover:opacity-92 hover:-translate-y-px whitespace-nowrap">
            Start a pilot <ArrowRight />
          </a>
          <Link to={ROUTES.PLATFORM} className="inline-flex items-center gap-2 text-sm text-white/55 px-5 py-3.5 rounded-[10px] no-underline border border-white/15 transition-all hover:border-white/35 hover:text-white/85 whitespace-nowrap">
            See the platform
          </Link>
        </div>
      </section>

    </main>
  )
}
