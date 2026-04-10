import { useEffect, useRef, useCallback, useState } from 'react'

// ─── Layout: 7 process nodes around center, no top node ───
// viewBox 600×420, center at (300, 210), ring radius 140

const CX = 300
const CY = 210
const R = 140
const NODE_R = 36

function pos(angleDeg: number): [number, number] {
  const rad = (angleDeg * Math.PI) / 180
  return [Math.round(CX + R * Math.cos(rad)), Math.round(CY + R * Math.sin(rad))]
}

// 7 nodes: skip the top (270°), distribute the rest
// Positions at: 295, 345, 35, 90 (bottom/exit), 145, 205, 245 degrees
const NODES = [
  { ...p(295), chaos: ['Creative', 'Agency'],      kartel: ['CIP', 'Platform'],         red: false },
  { ...p(345), chaos: ['Production', 'House'],     kartel: ['Orch.', 'Engine'],          red: false },
  { ...p(35),  chaos: ['10+ separate', 'Tools'],   kartel: ['Creative', 'Engineers'],    red: true },
  { ...p(90),  chaos: ['Revisions &', 'Rework'],   kartel: ['Asset', 'Delivery'],        red: true },  // bottom = exit node
  { ...p(145), chaos: ['Localization', 'Vendors'], kartel: ['Agentic', 'Agents'],        red: true },
  { ...p(205), chaos: ['Legal /', 'Approvals'],    kartel: ['Brand', 'Intelligence'],    red: true },
  { ...p(245), chaos: ['Media', 'Buying'],         kartel: ['Custom', 'Workflows'],      red: false },
]

function p(deg: number) { const [cx, cy] = pos(deg); return { cx, cy } }

// Index of the bottom/exit node
const EXIT_NODE = 3

// Cross lines between all process nodes
const CROSS_LINES: [number, number, number, number, number][] = []
for (let i = 0; i < NODES.length; i++) {
  for (let j = i + 1; j < NODES.length; j++) {
    const a = NODES[i], b = NODES[j]
    const isAdj = Math.abs(i - j) === 1 || (i === 0 && j === NODES.length - 1)
    const isRedLine = a.red || b.red
    const op = isAdj ? 0.55 : isRedLine ? (0.25 + (i + j) % 3 * 0.08) : 0.35
    CROSS_LINES.push([a.cx, a.cy, b.cx, b.cy, op])
  }
}

// Spoke lines from each node to center
function spokeEndpoints(nx: number, ny: number): [number, number, number, number] {
  const dx = CX - nx, dy = CY - ny
  const dist = Math.sqrt(dx * dx + dy * dy)
  const s = NODE_R / dist, e = 1 - 56 / dist
  return [Math.round(nx + dx * s), Math.round(ny + dy * s), Math.round(nx + dx * e), Math.round(ny + dy * e)]
}
const SPOKE_LINES = NODES.map(n => spokeEndpoints(n.cx, n.cy))

// Output grid
const OUTPUT_CHANNELS = ['SOCIAL', 'VIDEO', 'OOH', 'DIGITAL', 'PRINT', 'EMAIL']
const DOTS_PER_CHANNEL = 4

// Entry point: above the center (where input arrow feeds in)
const ENTRY_Y = -10  // starts above SVG viewBox — dot enters from the Creative Idea circle above
// Exit point: below exit node
const exitNode = NODES[EXIT_NODE]
const EXIT_CY = exitNode.cy + NODE_R + 10

// Chaos path: bounces through random process nodes, ends at exit node
function buildChaosPath(): number[] {
  const path: number[] = []
  let current = -1 // start from center area
  for (let i = 0; i < 10; i++) {
    let next: number
    do { next = Math.floor(Math.random() * NODES.length) } while (next === current || next === EXIT_NODE)
    path.push(next)
    current = next
  }
  path.push(EXIT_NODE)
  return path
}

// ─── Helpers ───

const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms))

function animEl(el: SVGElement | HTMLElement | null | undefined, props: Record<string, string>, ms = 400, delay = 0) {
  if (!el) return
  el.style.transition = Object.keys(props).map(p => `${p} ${ms}ms ease ${delay}ms`).join(', ')
  Object.entries(props).forEach(([k, v]) => { el.style[k as never] = v })
}

function animateDotAlongPath(el: SVGCircleElement, path: number[], hopDuration: number): Promise<void> {
  return new Promise((resolve) => {
    let step = 0
    el.setAttribute('cx', String(NODES[path[0]].cx))
    el.setAttribute('cy', String(NODES[path[0]].cy))
    el.setAttribute('opacity', '0.9')
    function nextHop() {
      step++
      if (step >= path.length) { resolve(); return }
      const target = NODES[path[step]]
      el.style.transition = `cx ${hopDuration}ms ease-in-out, cy ${hopDuration}ms ease-in-out`
      el.setAttribute('cx', String(target.cx))
      el.setAttribute('cy', String(target.cy))
      setTimeout(nextHop, hopDuration)
    }
    setTimeout(nextHop, 100)
  })
}

function animateDotLine(el: SVGCircleElement, x1: number, y1: number, x2: number, y2: number, duration: number): Promise<void> {
  return new Promise((resolve) => {
    el.style.transition = 'none'
    el.setAttribute('cx', String(x1))
    el.setAttribute('cy', String(y1))
    el.setAttribute('opacity', '0.9')
    requestAnimationFrame(() => {
      el.style.transition = `cx ${duration}ms ease-in-out, cy ${duration}ms ease-in-out`
      el.setAttribute('cx', String(x2))
      el.setAttribute('cy', String(y2))
      setTimeout(resolve, duration)
    })
  })
}

type Mode = 'chaos' | 'kartel'

// ─── Component ───

export function TransformVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeMode, setActiveMode] = useState<Mode>('chaos')
  const animIdRef = useRef(0) // incremented on each mode switch to cancel stale animations

  // Left column
  const textChaosRef = useRef<HTMLDivElement>(null)
  const textKartelRef = useRef<HTMLDivElement>(null)

  // Right column SVG
  const crossLinesRef = useRef<SVGGElement>(null)
  const spokeLinesRef = useRef<SVGGElement>(null)
  const flowCuesRef = useRef<SVGGElement>(null)
  const chaosOutputRef = useRef<HTMLDivElement>(null)
  const kartelOutputRef = useRef<HTMLDivElement>(null)
  const pulseRingRef = useRef<SVGCircleElement>(null)
  const centerCircleRef = useRef<SVGCircleElement>(null)
  const centerRingRef = useRef<SVGCircleElement>(null)
  const mainDotRef = useRef<SVGCircleElement>(null)
  const trailGroupRef = useRef<SVGGElement>(null)
  const inputCircleRef = useRef<SVGCircleElement>(null)
  const inputText1Ref = useRef<SVGTextElement>(null)
  const inputText2Ref = useRef<SVGTextElement>(null)
  const entryArrowRef = useRef<SVGGElement>(null)
  const exitArrowRef = useRef<SVGGElement>(null)

  const nodeRefs = useRef<Map<string, SVGElement | null>>(new Map())
  const gridDotRefs = useRef<(HTMLDivElement | null)[]>([])

  const setNodeRef = useCallback((key: string) => (el: SVGElement | null) => {
    nodeRefs.current.set(key, el)
  }, [])
  // gridDotRefs are set directly in the JSX via inline ref callbacks

  function dropTrail(color: string) {
    const g = trailGroupRef.current
    const main = mainDotRef.current
    if (!g || !main) return
    const trail = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    trail.setAttribute('cx', main.getAttribute('cx') || '0')
    trail.setAttribute('cy', main.getAttribute('cy') || '0')
    trail.setAttribute('r', '3')
    trail.setAttribute('fill', color)
    trail.setAttribute('opacity', '0.5')
    g.appendChild(trail)
    requestAnimationFrame(() => {
      trail.style.transition = 'opacity 1.5s ease'
      trail.setAttribute('opacity', '0')
    })
    setTimeout(() => trail.remove(), 1600)
  }

  // Reset all SVG elements to a neutral state
  function resetAll() {
    if (trailGroupRef.current) trailGroupRef.current.innerHTML = ''

    // Hide everything
    for (const ref of [textChaosRef, textKartelRef, chaosOutputRef, kartelOutputRef]) {
      if (ref.current) ref.current.style.cssText = 'opacity:0;transition:none'
    }
    for (const ref of [crossLinesRef, spokeLinesRef, flowCuesRef, entryArrowRef, exitArrowRef]) {
      if (ref.current) ref.current.style.cssText = 'opacity:0;transition:none'
    }
    gridDotRefs.current.forEach(d => { if (d) d.style.cssText = 'opacity:0;transition:none' })

    if (mainDotRef.current) {
      mainDotRef.current.setAttribute('opacity', '0')
      mainDotRef.current.style.cssText = 'transition:none'
    }

    // Center node → neutral
    if (centerCircleRef.current) {
      centerCircleRef.current.style.cssText = 'transition:none'
      centerCircleRef.current.setAttribute('fill', '#FEF4F4')
      centerCircleRef.current.setAttribute('stroke', '#E05555')
    }
    if (centerRingRef.current) {
      centerRingRef.current.style.cssText = 'transition:none'
      centerRingRef.current.setAttribute('stroke', '#E05555')
    }
    if (pulseRingRef.current) {
      pulseRingRef.current.style.cssText = 'transition:none;opacity:0'
      pulseRingRef.current.setAttribute('r', '60')
    }

    // Center text
    for (let i = 1; i <= 3; i++) {
      const ct = nodeRefs.current.get(`ct${i}`)
      const ck = nodeRefs.current.get(`ck${i}`)
      if (ct) { ct.style.cssText = 'transition:none'; ct.style.opacity = '1' }
      if (ck) { ck.style.cssText = 'transition:none'; ck.style.opacity = '0' }
    }

    // Outer nodes → chaos state
    NODES.forEach((n, i) => {
      const c = nodeRefs.current.get(`n${i}c`)
      if (c) {
        c.style.cssText = 'transition:none'
        c.setAttribute('fill', n.red ? '#FFF5F5' : '#FAFBFD')
        c.setAttribute('stroke', n.red ? '#E05555' : '#D6DCE8')
      }
      const ta = nodeRefs.current.get(`n${i}ta`)
      const tb = nodeRefs.current.get(`n${i}tb`)
      const ka = nodeRefs.current.get(`n${i}ka`)
      const kb = nodeRefs.current.get(`n${i}kb`)
      if (ta) { ta.style.cssText = 'transition:none'; ta.style.opacity = '1' }
      if (tb) { tb.style.cssText = 'transition:none'; tb.style.opacity = '1' }
      if (ka) { ka.style.cssText = 'transition:none'; ka.style.opacity = '0' }
      if (kb) { kb.style.cssText = 'transition:none'; kb.style.opacity = '0' }
    })
  }

  async function playChaos(animId: number) {
    resetAll()
    await wait(50)
    if (animIdRef.current !== animId) return

    // Color input circle red
    if (inputCircleRef.current) { inputCircleRef.current.setAttribute('stroke', '#E05555'); inputCircleRef.current.setAttribute('fill', 'rgba(224,85,85,.08)') }
    if (inputText1Ref.current) inputText1Ref.current.setAttribute('fill', '#E05555')
    if (inputText2Ref.current) inputText2Ref.current.setAttribute('fill', '#E05555')

    // Hide center node in chaos — no hub, just messy connections
    if (centerCircleRef.current) centerCircleRef.current.style.opacity = '0'
    if (centerRingRef.current) centerRingRef.current.style.opacity = '0'
    for (let i = 1; i <= 3; i++) {
      const ct = nodeRefs.current.get(`ct${i}`)
      if (ct) ct.style.opacity = '0'
    }

    // Show chaos elements with stronger lines
    animEl(crossLinesRef.current, { opacity: '1' }, 500)
    animEl(entryArrowRef.current, { opacity: '1' }, 400)
    animEl(exitArrowRef.current, { opacity: '1' }, 400)
    animEl(textChaosRef.current, { opacity: '1' }, 500)
    await wait(400)
    if (animIdRef.current !== animId) return

    // Red dot drops in
    const dot = mainDotRef.current!
    dot.setAttribute('fill', '#E05555')
    dot.style.filter = 'drop-shadow(0 0 6px #E05555)'
    dot.setAttribute('r', '6')
    await animateDotLine(dot, CX, ENTRY_Y, CX, CY, 500)
    if (animIdRef.current !== animId) return

    // Chaos bounce
    const chaosPath = buildChaosPath()
    const trailInterval = setInterval(() => dropTrail('#E05555'), 250)
    await animateDotAlongPath(dot, chaosPath, 260)
    clearInterval(trailInterval)
    if (animIdRef.current !== animId) return

    // Exit bottom
    await animateDotLine(dot, exitNode.cx, exitNode.cy, exitNode.cx, EXIT_CY + 30, 350)
    if (animIdRef.current !== animId) return

    dot.style.transition = 'opacity 200ms ease'
    dot.setAttribute('opacity', '0')
    animEl(chaosOutputRef.current, { opacity: '1' }, 400)
  }

  async function playKartel(animId: number) {
    resetAll()
    await wait(50)
    if (animIdRef.current !== animId) return

    // Color input circle blue
    if (inputCircleRef.current) { inputCircleRef.current.setAttribute('stroke', '#1E4DB7'); inputCircleRef.current.setAttribute('fill', 'rgba(30,77,183,.1)') }
    if (inputText1Ref.current) inputText1Ref.current.setAttribute('fill', '#4d8fff')
    if (inputText2Ref.current) inputText2Ref.current.setAttribute('fill', '#4d8fff')

    // Morph nodes to kartel state immediately (no chaos shown)
    if (centerCircleRef.current) {
      centerCircleRef.current.setAttribute('fill', '#E8EFF9')
      centerCircleRef.current.setAttribute('stroke', '#1E4DB7')
    }
    if (centerRingRef.current) {
      centerRingRef.current.setAttribute('stroke', '#1E4DB7')
    }
    for (let i = 1; i <= 3; i++) {
      const ct = nodeRefs.current.get(`ct${i}`)
      const ck = nodeRefs.current.get(`ck${i}`)
      if (ct) ct.style.opacity = '0'
      if (ck) ck.style.opacity = '1'
    }
    NODES.forEach((_, i) => {
      const c = nodeRefs.current.get(`n${i}c`)
      if (c) { c.setAttribute('fill', '#FAFBFD'); c.setAttribute('stroke', '#1E4DB7') }
      const ta = nodeRefs.current.get(`n${i}ta`)
      const tb = nodeRefs.current.get(`n${i}tb`)
      const ka = nodeRefs.current.get(`n${i}ka`)
      const kb = nodeRefs.current.get(`n${i}kb`)
      if (ta) ta.style.opacity = '0'
      if (tb) tb.style.opacity = '0'
      if (ka) ka.style.opacity = '1'
      if (kb) kb.style.opacity = '1'
    })

    // Show kartel elements
    animEl(spokeLinesRef.current, { opacity: '1' }, 500)
    animEl(flowCuesRef.current, { opacity: '1' }, 500)
    animEl(textKartelRef.current, { opacity: '1' }, 500)
    await wait(400)
    if (animIdRef.current !== animId) return

    // Blue dot drops in → clean flow
    const dot = mainDotRef.current!
    dot.setAttribute('fill', '#1E4DB7')
    dot.style.filter = 'drop-shadow(0 0 6px #1E4DB7)'
    dot.setAttribute('r', '6')
    // Clean flow: input → center → exit node → out
    await animateDotLine(dot, CX, ENTRY_Y, CX, CY, 350)
    if (animIdRef.current !== animId) return

    await animateDotLine(dot, CX, CY, exitNode.cx, exitNode.cy, 350)
    if (animIdRef.current !== animId) return

    await animateDotLine(dot, exitNode.cx, exitNode.cy, exitNode.cx, EXIT_CY + 30, 250)
    if (animIdRef.current !== animId) return

    // Explode into grid
    dot.style.transition = 'opacity 150ms ease, r 300ms ease'
    dot.setAttribute('opacity', '0')
    dot.setAttribute('r', '12')

    animEl(kartelOutputRef.current, { opacity: '1' }, 400)

    // Cascade dots: column by column, top to bottom
    gridDotRefs.current.forEach((el, idx) => {
      if (!el) return
      const col = Math.floor(idx / DOTS_PER_CHANNEL)
      const row = idx % DOTS_PER_CHANNEL
      const targetOp = el.dataset.op || '0.8'
      const delay = col * 80 + row * 60
      setTimeout(() => {
        if (animIdRef.current !== animId) return
        el.style.transition = 'opacity 350ms ease'
        el.style.opacity = targetOp
      }, delay)
    })
  }

  function switchMode(mode: Mode) {
    if (mode === activeMode) return
    setActiveMode(mode)
    const id = ++animIdRef.current
    if (mode === 'chaos') playChaos(id)
    else playKartel(id)
  }

  // Play chaos on mount
  useEffect(() => {
    const id = ++animIdRef.current
    const timer = setTimeout(() => playChaos(id), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section ref={containerRef} className="relative bg-navy-deep overflow-hidden py-12 md:py-16">

      {/* ── Header + toggle ── */}
      <div className="text-center px-6 mb-8">
        <h2 className="text-[clamp(28px,3.5vw,44px)] font-light text-white tracking-tight leading-[1.1] mb-6">
          Your creative is being held hostage<br /><strong className="font-medium">by your supply chain.</strong>
        </h2>

        <div className="inline-flex rounded-xl bg-white/[0.06] border border-white/[0.1] p-1.5">
          <button
            onClick={() => switchMode('chaos')}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer border-none ${
              activeMode === 'chaos'
                ? 'bg-red/20 text-red shadow-[0_0_20px_rgba(224,85,85,.15)]'
                : 'bg-transparent text-white/40 hover:text-white/60'
            }`}
          >
            Today&apos;s Creative Supply Chain
          </button>
          <button
            onClick={() => switchMode('kartel')}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 cursor-pointer border-none ${
              activeMode === 'kartel'
                ? 'bg-blue/20 text-[#4d8fff] shadow-[0_0_20px_rgba(30,77,183,.2)]'
                : 'bg-transparent text-white/40 hover:text-white/60'
            }`}
          >
            With Kartel&apos;s Creative Orchestration
          </button>
        </div>
      </div>

      {/* ── 3-column layout: Copy | Labels | Diagram — using sub-grid rows ── */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_80px_1.1fr] max-w-[1300px] mx-auto">

        {/* ═══ COL 1: Copy (spans all 3 implicit rows) ═══ */}
        <div className="relative md:row-span-5 flex items-center px-8 md:px-12 lg:px-16 py-6 md:py-0 min-h-[220px]">

          <div ref={textChaosRef} className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 lg:px-16 opacity-0">
            <div className="font-mono text-xs tracking-[0.15em] uppercase text-red mb-4">
              Today&apos;s Creative Supply Chain
            </div>
            <h3 className="text-[clamp(22px,2.8vw,32px)] font-light text-white tracking-tight leading-[1.25] mb-4">
              Complex &nbsp;&middot;&nbsp; Limited output<br />Weeks to deliver
            </h3>
            <p className="text-base text-white/45 leading-relaxed max-w-[360px]">
              Fragmented supply chain = slow, expensive, limited output.
            </p>
          </div>

          <div ref={textKartelRef} className="absolute inset-0 flex flex-col justify-center px-8 md:px-12 lg:px-16 opacity-0">
            <div className="font-mono text-xs tracking-[0.15em] uppercase text-[#4d8fff] mb-4">
              With Kartel Creative Orchestration
            </div>
            <h3 className="text-[clamp(22px,2.8vw,32px)] font-light text-white tracking-tight leading-[1.25] mb-4">
              Streamlined &nbsp;&middot;&nbsp; Amplified output<br />Days to deliver
            </h3>
            <p className="text-base text-white/45 leading-relaxed max-w-[360px]">
              Unified orchestration = fast, scalable, brand-accurate output.
            </p>
          </div>
        </div>

        {/* ── ROW 1: INPUT label + Creative Idea circle ── */}
        <div className="hidden md:flex flex-col items-center justify-center">
          <div className="font-mono text-[11px] tracking-[0.15em] text-white/60 uppercase font-medium">Input</div>
          <div className="font-mono text-[9px] tracking-[0.08em] text-white/30 mt-1 text-center">The Creative<br />Idea</div>
        </div>
        <div className="flex justify-center py-3">
          <svg viewBox="0 0 80 72" className="w-[80px] h-[72px]">
            <circle ref={inputCircleRef} cx={40} cy={36} r={32} fill="rgba(224,85,85,.1)" stroke="#E05555" strokeWidth="2" />
            <text ref={inputText1Ref} x={40} y={30} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="10" fontWeight="500" fill="#E05555" letterSpacing="1.5">CREATIVE</text>
            <text ref={inputText2Ref} x={40} y={45} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="10" fontWeight="500" fill="#E05555" letterSpacing="1.5">IDEA</text>
          </svg>
        </div>

        {/* ── Divider between INPUT and PROCESS ── */}
        <div className="hidden md:flex justify-center"><div className="w-px h-3 bg-white/15" /></div>
        <div className="flex justify-center"><div className="w-px h-3 bg-white/15" /></div>

        {/* ── ROW 2: PROCESS label + Radial diagram ── */}
        <div className="hidden md:flex flex-col items-center justify-center">
          <div className="font-mono text-[11px] tracking-[0.15em] text-white/60 uppercase font-medium">Process</div>
          <div className="font-mono text-[9px] tracking-[0.08em] text-white/30 mt-1 text-center">Your Creative<br />Supply Chain</div>
        </div>
        <div className="flex justify-center px-4">
          <svg viewBox="0 4 600 392" className="w-full max-w-[500px] block overflow-visible">

            {/* Entry arrow: from top of SVG down into center */}
            <g ref={entryArrowRef} opacity="0">
              <line x1={CX} y1={10} x2={CX} y2={CY - 58}
                stroke="rgba(255,255,255,.2)" strokeWidth="1" strokeDasharray="3 3" />
              <path d={`M${CX - 3} ${CY - 61}L${CX} ${CY - 56}L${CX + 3} ${CY - 61}`}
                stroke="rgba(255,255,255,.25)" strokeWidth="1.2" fill="none" />
            </g>

            {/* Exit arrow: from exit node down out of SVG */}
            <g ref={exitArrowRef} opacity="0">
              <line x1={exitNode.cx} y1={exitNode.cy + NODE_R + 2} x2={exitNode.cx} y2={EXIT_CY}
                stroke="rgba(255,255,255,.15)" strokeWidth="1" strokeDasharray="3 3" />
              <path d={`M${exitNode.cx - 3} ${EXIT_CY - 3}L${exitNode.cx} ${EXIT_CY + 2}L${exitNode.cx + 3} ${EXIT_CY - 3}`}
                stroke="rgba(255,255,255,.2)" strokeWidth="1.2" fill="none" />
            </g>

            {/* Cross-connection lines */}
            <g ref={crossLinesRef} opacity="0">
              {CROSS_LINES.map(([x1, y1, x2, y2, op], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke={op > 0.3 ? '#B0BAD0' : '#E05555'} strokeWidth="1" opacity={op} />
              ))}
            </g>

            <g ref={trailGroupRef} />

            {/* Spoke lines */}
            <g ref={spokeLinesRef} opacity="0">
              {SPOKE_LINES.map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#1E4DB7" strokeWidth="1.6" opacity=".5" />
              ))}
            </g>

            {/* Kartel flow cues (blue arrows) */}
            <g ref={flowCuesRef} opacity="0">
              <line x1={CX} y1={10} x2={CX} y2={CY - 58}
                stroke="#4d8fff" strokeWidth="1" opacity=".4" strokeDasharray="3 3" />
              <path d={`M${CX - 3} ${CY - 61}L${CX} ${CY - 56}L${CX + 3} ${CY - 61}`}
                stroke="#4d8fff" strokeWidth="1.2" fill="none" opacity=".4" />
              <line x1={exitNode.cx} y1={exitNode.cy + NODE_R + 2} x2={exitNode.cx} y2={EXIT_CY}
                stroke="#4d8fff" strokeWidth="1" opacity=".4" strokeDasharray="3 3" />
              <path d={`M${exitNode.cx - 3} ${EXIT_CY - 3}L${exitNode.cx} ${EXIT_CY + 2}L${exitNode.cx + 3} ${EXIT_CY - 3}`}
                stroke="#4d8fff" strokeWidth="1.2" fill="none" opacity=".4" />
            </g>

            {/* Outer nodes */}
            {NODES.map((n, i) => (
              <g key={i}>
                <circle ref={setNodeRef(`n${i}c`)} cx={n.cx} cy={n.cy} r={NODE_R}
                  fill={n.red ? '#FFF5F5' : '#FAFBFD'} stroke={n.red ? '#E05555' : '#D6DCE8'} strokeWidth="1.2" />
                <text ref={setNodeRef(`n${i}ta`)} x={n.cx} y={n.cy - 6} textAnchor="middle"
                  fontFamily="'DM Sans',sans-serif" fontSize="9" fill={n.red ? '#C04040' : '#8A96B0'}>{n.chaos[0]}</text>
                <text ref={setNodeRef(`n${i}tb`)} x={n.cx} y={n.cy + 8} textAnchor="middle"
                  fontFamily="'DM Sans',sans-serif" fontSize="11" fontWeight="500" fill={n.red ? '#C04040' : '#0F1D3A'}>{n.chaos[1]}</text>
                <text ref={setNodeRef(`n${i}ka`)} x={n.cx} y={n.cy - 6} textAnchor="middle"
                  fontFamily="'DM Mono','Courier New',monospace" fontSize="8" fill="#1E4DB7" letterSpacing=".5" opacity="0">{n.kartel[0]}</text>
                <text ref={setNodeRef(`n${i}kb`)} x={n.cx} y={n.cy + 8} textAnchor="middle"
                  fontFamily="'DM Sans',sans-serif" fontSize="11" fontWeight="500" fill="#0F1D3A" opacity="0">{n.kartel[1]}</text>
              </g>
            ))}

            {/* Center node */}
            <circle ref={pulseRingRef} cx={CX} cy={CY} r={60} fill="none" stroke="#1E4DB7" strokeWidth="2" opacity="0" />
            <circle ref={centerCircleRef} cx={CX} cy={CY} r={56} fill="#FEF4F4" stroke="#E05555" strokeWidth="2.5" />
            <circle ref={centerRingRef} cx={CX} cy={CY} r={46} fill="none" stroke="#E05555" strokeWidth=".7" opacity=".4" />

            <text ref={setNodeRef('ct1')} x={CX} y={CY - 10} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="10" fill="#8A96B0" letterSpacing="1">YOUR</text>
            <text ref={setNodeRef('ct2')} x={CX} y={CY + 4} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="10" fill="#8A96B0" letterSpacing="1">BRAND</text>
            <text ref={setNodeRef('ct3')} x={CX} y={CY + 18} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="10" fill="#8A96B0" letterSpacing="1">IDEA</text>

            <text ref={setNodeRef('ck1')} x={CX} y={CY - 10} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="14" fontWeight="500" fill="#0F1D3A" letterSpacing="2" opacity="0">KARTEL</text>
            <text ref={setNodeRef('ck2')} x={CX} y={CY + 5} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="9" fill="#1E4DB7" letterSpacing="2" opacity="0">CREATIVE</text>
            <text ref={setNodeRef('ck3')} x={CX} y={CY + 19} textAnchor="middle" fontFamily="'DM Mono','Courier New',monospace" fontSize="9" fill="#1E4DB7" letterSpacing="2" opacity="0">ENGINE</text>

            {/* Traveling dot */}
            <circle ref={mainDotRef} cx={CX} cy={ENTRY_Y} r={6} fill="#E05555" opacity="0" />
          </svg>
        </div>

      </div>

      {/* ── OUTPUT row: same grid as above ── */}
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_80px_1.1fr] -mt-2">

        {/* Empty — copy column */}
        <div className="hidden md:block" />

        {/* OUTPUT label — same style as INPUT and PROCESS */}
        <div className="hidden md:flex flex-col items-center justify-center">
          <div className="font-mono text-[11px] tracking-[0.15em] text-white/60 uppercase font-medium">Output</div>
          <div className="font-mono text-[9px] tracking-[0.08em] text-white/30 mt-1 text-center">Delivered<br />Creative</div>
        </div>

        {/* Output content — same column as diagram */}
        <div className="flex flex-col items-center px-4 pb-8">

          {/* Chaos output */}
          <div ref={chaosOutputRef} className="text-center opacity-0 mt-4">
            {/* 6 red dots — same grid as kartel blue dots */}
            <div className="grid grid-cols-6 gap-x-3 max-w-[460px] mx-auto mb-5">
              {[0.6, 0.5, 0.4, 0.35, 0.25, 0.15].map((op, i) => (
                <div key={i} className="flex justify-center">
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-red" style={{ opacity: op }} />
                </div>
              ))}
            </div>

            {/* Metrics grid — 3x2 */}
            <div className="grid grid-cols-3 gap-x-6 gap-y-4 max-w-[460px] mx-auto text-center">
              <div>
                <div className="font-mono text-[13px] md:text-[15px] text-red/90 font-medium">6-8 Weeks</div>
                <div className="font-mono text-[8px] md:text-[9px] text-white/30 tracking-[0.06em] mt-1">Time to deliver</div>
              </div>
              <div>
                <div className="font-mono text-[13px] md:text-[15px] text-red/90 font-medium">4-6 Handoffs</div>
                <div className="font-mono text-[8px] md:text-[9px] text-white/30 tracking-[0.06em] mt-1">Between teams</div>
              </div>
              <div>
                <div className="font-mono text-[13px] md:text-[15px] text-red/90 font-medium">3+ Revisions</div>
                <div className="font-mono text-[8px] md:text-[9px] text-white/30 tracking-[0.06em] mt-1">Before approval</div>
              </div>
              <div>
                <div className="font-mono text-[13px] md:text-[15px] text-red/90 font-medium">7+ Vendors</div>
                <div className="font-mono text-[8px] md:text-[9px] text-white/30 tracking-[0.06em] mt-1">Managing your<br />supply chain</div>
              </div>
              <div>
                <div className="font-mono text-[13px] md:text-[15px] text-red/90 font-medium">1-2 Assets</div>
                <div className="font-mono text-[8px] md:text-[9px] text-white/30 tracking-[0.06em] mt-1">Final deliverables<br />per brief</div>
              </div>
              <div>
                <div className="font-mono text-[13px] md:text-[15px] text-red/90 font-medium">60%+ Budget</div>
                <div className="font-mono text-[8px] md:text-[9px] text-white/30 tracking-[0.06em] mt-1">On coordination,<br />not creation</div>
              </div>
            </div>
          </div>

          {/* Kartel output */}
          <div ref={kartelOutputRef} className="text-center opacity-0">
            <div className="font-mono text-[10px] text-white/35 tracking-[0.06em] mb-3">
              50+ VARIANTS · EVERY FORMAT · EVERY MARKET · ALWAYS ON
            </div>
            <div className="grid grid-cols-6 gap-x-3 gap-y-2 max-w-[460px] mx-auto">
              {OUTPUT_CHANNELS.map((ch, colIdx) => (
                <div key={ch} className="flex flex-col items-center gap-1.5">
                  <div className="font-mono text-[9px] md:text-[10px] tracking-[0.06em] text-[#4d8fff]/70 uppercase font-medium">{ch}</div>
                  {Array.from({ length: 4 }).map((_, rowIdx) => {
                    const dotIdx = colIdx * 4 + rowIdx
                    const rowOpacity = 1.0 - rowIdx * 0.2
                    return (
                      <div
                        key={rowIdx}
                        ref={(el) => { gridDotRefs.current[dotIdx] = el }}
                        className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-blue"
                        style={{ opacity: 0 }}
                        data-op={String(Math.max(0.25, rowOpacity))}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
