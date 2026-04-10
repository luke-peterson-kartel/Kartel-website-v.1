// ─── Types ───

export interface MediaAsset {
  src: string
  alt: string
}

export interface FeatureItem {
  id: string
  image: MediaAsset
  title: string
  subtitle: string
  description: string
  platform: string
  tags: string[]
}

export interface FeatureBullet {
  title: string
  description: string
}

export interface ProductSection {
  id: string
  layerNumber: string
  layerLabel: string
  name: string
  shortName: string
  platformLabel: string
  tagline: string
  body: string
  featureBullets: FeatureBullet[]
  heroImage: MediaAsset
  secondaryImage?: MediaAsset
  features: FeatureItem[]
}

// ─── Data ───

export const products: ProductSection[] = [
  {
    id: 'cip',
    layerNumber: '01',
    layerLabel: 'Client Layer',
    name: 'Client Intelligence Platform',
    shortName: 'CIP',
    platformLabel: 'CIP — Your portal into the supply chain',
    tagline: 'Your brand command center. Simple on the surface. Powerful underneath.',
    body: 'A clean, intuitive interface built for brands and their agencies. Submit a brief in minutes. Track every deliverable in real time. Review, comment, request changes, and approve final assets — all in one place, with no production complexity leaking through.',
    featureBullets: [
      { title: 'Global campaign dashboard', description: 'see every project, deliverable, and asset across all brands and divisions at a glance. Delivery calendar keeps every milestone visible.' },
      { title: 'Project & task tracking', description: 'full creative type, platform, status, V1 review date, and final delivery date for every deliverable in one table.' },
      { title: 'Built-in client chat', description: 'message directly on the project, comment on specific deliverables, and get responses without leaving the platform.' },
      { title: 'Works on any device', description: 'full desktop and mobile experience so brands can review and approve assets from anywhere.' },
    ],
    heroImage: { src: '/images/cip_dashboard.png', alt: 'CIP Dashboard' },
    secondaryImage: { src: '/images/cip_project.png', alt: 'CIP Project mobile view' },
    features: [
      {
        id: 'cip-dashboard',
        image: { src: '/images/cip_dashboard.png', alt: 'CIP Dashboard' },
        title: 'Brand dashboard',
        subtitle: 'Projects · Deliverables · Calendar',
        description:
          "The client's home base. A live overview of every project, open deliverable request, and asset received — with the delivery calendar showing every milestone across the month. Newell Rubbermaid, MGM Resorts, or any brand sees their entire Kartel activity in one clean view the moment they log in.",
        platform: 'CIP — Client Intelligence Platform',
        tags: ['Dashboard', 'Projects', 'Deliverables', 'Delivery calendar'],
      },
      {
        id: 'cip-project',
        image: { src: '/images/cip_project.png', alt: 'CIP Project view' },
        title: 'Project view & client chat',
        subtitle: 'Tasks · Delivery calendar · Live chat',
        description:
          'Every campaign has a dedicated project view: all deliverables with creative type, platform, status, requested dates, V1 review, and final delivery in one table. The live chat panel on the right lets clients and production communicate directly on the project — no email, no external threads. Comments and updates stay attached to the work.',
        platform: 'CIP — Client Intelligence Platform',
        tags: ['Task tracking', 'Live chat', 'Delivery calendar', 'Platform targeting'],
      },
      {
        id: 'cip-deliverables',
        image: { src: '/images/cip_deliverables.png', alt: 'CIP Deliverables tracker' },
        title: 'Deliverable requests tracker',
        subtitle: 'Cross-project · Status · Platform · Type',
        description:
          "A cross-project view of every deliverable request — name, project, priority, status, platform, asset type, and creation date in one table. Clients can track the status of every request across all their projects at once, without drilling into individual campaigns. Filter and sort to find exactly what you're looking for instantly.",
        platform: 'CIP — Client Intelligence Platform',
        tags: ['Cross-project view', 'Status tracking', 'Platform', 'Asset type'],
      },
      {
        id: 'cip-brief',
        image: { src: '/images/cip_brief.png', alt: 'CIP Brief editor' },
        title: 'Brief & asset specs submission',
        subtitle: 'Brief · Asset specs · Timeline · Chat',
        description:
          'Each deliverable request includes a full brief editor with rich text formatting, asset specs (asset type, platform, count, dimensions, duration), a timeline with key dates, and a direct chat channel. Clients submit exactly what they need — format, size, platform — and production has everything required to execute without back-and-forth. The brief, specs, and conversation are always attached to the deliverable.',
        platform: 'CIP — Client Intelligence Platform',
        tags: ['Brief editor', 'Asset specs', 'Dimensions', 'Duration', 'Timeline', 'Chat'],
      },
      {
        id: 'cip-review',
        image: { src: '/images/cip_review.png', alt: 'CIP Asset review' },
        title: 'Asset review & approval',
        subtitle: 'Pending · Needs changes · Approved',
        description:
          'Delivered assets are organized into review states: Pending Review, Needs Changes, and Approved. Clients see every file with its review status and file size, and can navigate between deliverables with the arrow controls. The upload button lets clients add reference files directly. Production and client both see the same asset state in real time — no confusion about which version is current.',
        platform: 'CIP — Client Intelligence Platform',
        tags: ['Pending review', 'Needs changes', 'Approved', 'Asset delivery'],
      },
    ],
  },
  {
    id: 'ipo',
    layerNumber: '02',
    layerLabel: 'Orchestration Layer',
    name: 'Internal Production Orchestrator',
    shortName: 'IPO',
    platformLabel: 'IPO — The creative engine',
    tagline: 'Where your supply chain gets simplified. Where your production logic lives.',
    body: "The IPO is the operational spine of Kartel — invisible to clients, indispensable to production. Every brief that enters the CIP is automatically broken into tasks, assembled into the right team, tracked through production, and delivered on schedule. Budget oversight, team coordination, and delivery management all run here.",
    featureBullets: [
      { title: 'Client & campaign management', description: 'full hierarchy from client to project to individual deliverable, with real-time status, scope, and timeline at every level.' },
      { title: 'Task sequencing & assignment', description: 'production steps broken down, prioritized, and tracked from brief to final delivery with assignee visibility and due dates.' },
      { title: 'Cost & credit analytics', description: 'real-time visibility into spend by user, model, and application across the entire production operation.' },
      { title: 'Asset library & media search', description: 'every generated and uploaded asset searchable by prompt, model, and metadata across all clients and campaigns.' },
    ],
    heroImage: { src: '/images/ipo_client.png', alt: 'IPO Client management' },
    features: [
      {
        id: 'ipo-client',
        image: { src: '/images/ipo_client.png', alt: 'IPO Client management' },
        title: 'Client & project management',
        subtitle: 'Hierarchy · Projects · Asset search',
        description:
          'Full client hierarchy from parent brand down to individual campaign. Each client record holds all projects, asset search, users, and history in one place. Status tracking, scope summaries, and CIP integration mean the production team and client are always looking at the same source of truth — no email threads, no missed updates.',
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['Client hierarchy', 'Project tracking', 'CIP integration', 'Asset search'],
      },
      {
        id: 'ipo-campaign',
        image: { src: '/images/ipo_campaign.png', alt: 'IPO Campaign board' },
        title: 'Campaign task board & delivery calendar',
        subtitle: 'Task tracking · Delivery schedule',
        description:
          "Every campaign broken into tasks with assignees, priority, status, type, and due dates. Tasks toggle between client-visible and internal. A live delivery calendar maps every deliverable milestone so nothing slips — the team sees exactly what's due today, this week, and this month across all active campaigns simultaneously.",
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['Task board', 'Delivery calendar', 'Assignees', 'Status tracking'],
      },
      {
        id: 'ipo-deliverable',
        image: { src: '/images/ipo_deliverable.png', alt: 'IPO Deliverable review' },
        title: 'Deliverable review & asset management',
        subtitle: 'Assets · Review · Steps · Chat',
        description:
          'Each deliverable has its own workspace: assignee, status, priority, client visibility toggle, and key dates (requested, V1 review, final due). The Assets tab shows all files grouped by review state — Pending Review, Needs Changes, Approved. Production steps, prompts, timeline, chat, and metadata all live in dedicated tabs. Clients review and approve directly; production responds in the same interface.',
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['Asset review', 'Production steps', 'Brief', 'Prompts', 'Timeline', 'Chat'],
      },
      {
        id: 'ipo-user-profile',
        image: { src: '/images/ipo_user_profile.png', alt: 'IPO User analytics' },
        title: 'User performance analytics',
        subtitle: 'Jobs · Credits · Success rate · Models',
        description:
          "Per-user production intelligence: total jobs, credits spent, success rate, average processing time, generation activity over 30 days, model usage breakdown, and daily cost trends. Managers can see exactly how each creative engineer is performing, which models they're using most, and where credits are going — in real time.",
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['Job analytics', 'Credit tracking', 'Success rate', 'Model usage'],
      },
      {
        id: 'ipo-users',
        image: { src: '/images/ipo_users.png', alt: 'IPO Team management' },
        title: 'Team & credit management',
        subtitle: 'Users · Credits · Roles · Status',
        description:
          'Full roster management for all platform users — application assignment, credit balances, storage usage, status, and join date in one table. Credits are editable per user so production managers can allocate compute budget to the right people for the right jobs without touching the underlying infrastructure.',
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['Team roster', 'Credit management', 'Role assignment', 'Status'],
      },
      {
        id: 'ipo-costs',
        image: { src: '/images/ipo_costs.png', alt: 'IPO Cost analytics' },
        title: 'Cost & usage intelligence',
        subtitle: 'Credits · Spend · Model breakdown',
        description:
          'Full cost analytics across the production operation — total credits consumed, dollar spend, jobs completed, and cost per user per month. Cost-over-time charts, model-by-model spend breakdown, and top-user rankings give operations leads the visibility to optimize production efficiency and keep client engagements on budget.',
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['Cost analytics', 'Credit spend', 'Model breakdown', 'Per-user costs'],
      },
      {
        id: 'ipo-media',
        image: { src: '/images/ipo_media.png', alt: 'IPO Media library' },
        title: 'Media search & asset library',
        subtitle: '53K+ assets · Prompt search · Models',
        description:
          "Every generated and uploaded asset across all clients and campaigns is searchable by prompt, model, file type, and metadata. 53,000+ assets indexed and filterable in real time. Click any asset to see its full generation prompt, model used, and output details — making it easy to re-run, remix, or repurpose any asset in the library.",
        platform: 'IPO — Internal Production Orchestrator',
        tags: ['53K+ assets', 'Prompt search', 'Model filter', 'Metadata'],
      },
    ],
  },
  {
    id: 'gp',
    layerNumber: '03',
    layerLabel: 'Generative Layer',
    name: 'Generative Platform',
    shortName: 'GP',
    platformLabel: 'GP — The generative engineering suite',
    tagline: 'Where models are trained, workflows are built, agents are deployed, and assets are generated.',
    body: "The GP is Kartel's creative production environment — a real-time multiplayer canvas where creative engineers, model trainers, and agentic agents operate together. Custom workflows are built to your brand specifications. Models are fine-tuned on your data. Agents run continuously, generating, versioning, and delivering assets at a pace no human team can match alone.",
    featureBullets: [
      { title: 'Real-time multiplayer canvas', description: 'creative engineers and agents work in parallel on the same production environment, with full visibility into every output.' },
      { title: 'Custom model training', description: "models fine-tuned on your brand's visual identity, tone, and performance data so outputs are genuinely brand-native." },
      { title: 'Agentic production', description: 'agents execute generation, versioning, format adaptation, and channel delivery autonomously, 24 hours a day.' },
      { title: 'Workflow architecture', description: 'production logic built specifically for your brand — not generic templates, but engineered pipelines that match your creative process.' },
    ],
    heroImage: { src: '/images/gp_canvas.png', alt: 'GP Canvas' },
    features: [
      {
        id: 'gp-canvas',
        image: { src: '/images/gp_canvas.png', alt: 'GP Canvas workspace' },
        title: 'Multiplayer generative canvas',
        subtitle: 'Multiplayer generative workspace',
        description:
          'Creative engineers and agents work in parallel on a shared visual workspace. Drag, arrange, and iterate on generated assets in real time. Every object — image, video, audio, or agent output — lives on one infinite canvas with full project history and version control.',
        platform: 'GP — Generative Platform',
        tags: ['Canvas', 'Asset management', 'Multiplayer', 'Real-time', 'Agents'],
      },
      {
        id: 'gp-video',
        image: { src: '/images/gp_video.png', alt: 'GP Video generation' },
        title: 'AI video generation',
        subtitle: 'Multi-model AI video creation',
        description:
          'Image-to-video, text-to-video, first/last frame, and video-to-video generation powered by leading models including Kling Q3 Pro. Generate multiple variants simultaneously. Remix, copy, and iterate — all with full parameter control and model selection directly in the interface.',
        platform: 'GP — Generative Platform',
        tags: ['Image to Video', 'Text to Video', 'Kling Q3 Pro', 'Multi-variant', 'Remix'],
      },
      {
        id: 'gp-nodes',
        image: { src: '/images/gp_nodes.png', alt: 'GP Workflow builder' },
        title: 'Visual workflow builder',
        subtitle: 'Node-based pipeline engineering',
        description:
          'Build custom production pipelines with a node-based editor. Chain image processing, generation, captioning, slicing, and output nodes into repeatable brand workflows. Save, import, and run automated pipelines that process entire asset libraries without manual intervention.',
        platform: 'GP — Generative Platform',
        tags: ['Workflow builder', 'Node editor', 'Pipeline automation', 'Batch runs'],
      },
      {
        id: 'gp-editor',
        image: { src: '/images/gp_editor.png', alt: 'GP Video editor' },
        title: 'Video editor & timeline',
        subtitle: 'Multi-track timeline & assembly',
        description:
          'Multi-track timeline editor for assembling, cutting, and sequencing generated video assets into final deliverables. Layer tracks, control timing, add effects, and export directly to channel-specific formats — all without leaving the platform.',
        platform: 'GP — Generative Platform',
        tags: ['Multi-track', 'Video assembly', 'Timeline', 'Export'],
      },
      {
        id: 'gp-audio',
        image: { src: '/images/gp_audio.png', alt: 'GP Audio synthesis' },
        title: 'AI voice & audio synthesis',
        subtitle: 'Voice cloning & speech generation',
        description:
          'Zero-shot voice cloning and speech synthesis with natural language quality. Generate narration, voiceovers, and character audio using models including F5-TTS, MiniMax, and Chatterbox HD. Reference audio cloning means brand voice stays consistent across every asset.',
        platform: 'GP — Generative Platform',
        tags: ['Voice cloning', 'Speech synthesis', 'F5-TTS', 'MiniMax', 'Chatterbox HD'],
      },
    ],
  },
]

// Helper to find a product by ID
export function getProduct(id: string): ProductSection | undefined {
  return products.find((p) => p.id === id)
}
