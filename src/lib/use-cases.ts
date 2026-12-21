export type UseCase = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  updatedAt: string;
  hero: string;
  pains: string[];
  blocks: Array<{
    name: string;
    href: string;
    reason: string;
  }>;
  steps: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
  cta: {
    label: string;
    href: string;
  };
};

export const useCases: UseCase[] = [
  {
    slug: 'ai-dashboard-blocks',
    title: 'AI Dashboard Blocks for React Products',
    description:
      'Use VectorMotion as the dashboard UI layer for AI coding agents so they spend less context rebuilding charts, cards, and admin screens.',
    audience: 'Founders and developers building with Cursor, Claude Code, Codex, or other AI coding agents.',
    primaryKeyword: 'AI dashboard blocks',
    secondaryKeywords: ['AI-ready React dashboard blocks', 'AI dashboard UI', 'AI coding dashboard components'],
    updatedAt: '2026-07-31',
    hero:
      'If your AI agent keeps recreating the same KPI cards, charts, and admin panels, give it a small set of dashboard blocks first. VectorMotion is built to reduce token waste and move the agent toward product behavior faster.',
    pains: [
      'AI agents spend too much context on layout and styling instead of product logic.',
      'Generated dashboards often look inconsistent across pages.',
      'Teams need a reusable UI reference that agents can understand quickly.',
    ],
    blocks: [
      { name: 'Active Model Card', href: '/docs/ai-ml/active-model-card', reason: 'Good starting point for model status surfaces.' },
      { name: 'Model Accuracy Card', href: '/docs/ai-ml/model-accuracy-card', reason: 'Useful for AI product quality dashboards.' },
      { name: 'Templates', href: '/templates', reason: 'Start from a complete dashboard surface, not a blank page.' },
    ],
    steps: [
      'Pick the closest industry route in VectorMotion docs.',
      'Give your AI agent the matching block URLs and your app data model.',
      'Ask it to compose the dashboard around real routes, filters, and empty states.',
    ],
    faq: [
      { question: 'Is VectorMotion an AI coding tool?', answer: 'No. VectorMotion is the dashboard UI library you can point AI coding tools at when building React dashboards.' },
      { question: 'Why not ask the AI to create the UI from scratch?', answer: 'You can, but it burns context and often produces inconsistent UI. Reusable blocks keep the agent focused on the actual product surface.' },
      { question: 'What stack does VectorMotion target?', answer: 'VectorMotion targets modern React dashboards with Tailwind, Motion, and Recharts-style UI patterns.' },
    ],
    cta: { label: 'Browse AI dashboard blocks', href: '/docs/ai-ml/active-model-card' },
  },
  {
    slug: 'react-finance-dashboard-components',
    title: 'React Finance Dashboard Components for SaaS Operators',
    description:
      'Build finance dashboards with focused React blocks for revenue, burn, runway, margin, transactions, and operating health.',
    audience: 'SaaS founders, internal tools teams, finance products, and agencies building client dashboards.',
    primaryKeyword: 'React finance dashboard components',
    secondaryKeywords: ['finance dashboard blocks', 'SaaS finance dashboard UI', 'MRR dashboard React'],
    updatedAt: '2026-07-31',
    hero:
      'Finance dashboards should answer operating questions quickly: what changed, what is healthy, and what needs attention. VectorMotion gives you finance UI blocks before the data pipeline is perfect.',
    pains: [
      'Finance dashboards become slow when teams wait for every backend detail before designing the surface.',
      'Generic admin components do not speak the language of revenue, burn, runway, and cash flow.',
      'Founders and clients need the first screen to be readable in seconds.',
    ],
    blocks: [
      { name: 'MRR Card', href: '/docs/finance/finance-mrr-card', reason: 'Anchor the dashboard around recurring revenue.' },
      { name: 'Burn Rate Card', href: '/docs/finance/finance-burn-rate', reason: 'Show spending pace and operating pressure clearly.' },
      { name: 'Revenue Streams Card', href: '/docs/finance/finance-revenue-streams-card', reason: 'Separate revenue sources without custom chart work.' },
    ],
    steps: [
      'Start with MRR, burn, runway, gross profit, and recent transactions.',
      'Prototype the dashboard with mocked numbers first.',
      'Wire real billing/accounting data only after the hierarchy is useful.',
    ],
    faq: [
      { question: 'Can I use these before my Stripe or accounting data is final?', answer: 'Yes. The practical path is to validate dashboard layout and terminology first, then wire real data.' },
      { question: 'Are these only for finance startups?', answer: 'No. They also fit SaaS admin panels, client portals, internal finance tools, and agency dashboards.' },
      { question: 'What should a first finance dashboard include?', answer: 'Start with revenue, burn rate, runway, gross profit, cash flow, and recent transactions before adding deeper views.' },
    ],
    cta: { label: 'Open finance blocks', href: '/docs/finance/finance-mrr-card' },
  },
  {
    slug: 'react-admin-dashboard-components',
    title: 'React Admin Dashboard Components for Shipping Faster',
    description:
      'Use focused admin dashboard blocks to get from blank screen to useful product surface without building every card from scratch.',
    audience: 'Product engineers, solo builders, and agencies building SaaS admin panels.',
    primaryKeyword: 'React admin dashboard components',
    secondaryKeywords: ['SaaS admin dashboard components', 'React dashboard UI kit', 'admin panel dashboard blocks'],
    updatedAt: '2026-07-31',
    hero:
      'Most admin dashboards need the same building blocks: metrics, activity, status, alerts, tables, and trends. VectorMotion packages those surfaces so you can spend time on the product workflow.',
    pains: [
      'Blank admin panels slow down early product validation.',
      'Generic UI kits leave too much dashboard-specific work to rebuild.',
      'Inconsistent admin screens reduce trust before the buyer reaches checkout.',
    ],
    blocks: [
      { name: 'Finance Dashboard Template', href: '/templates/finance-dashboard', reason: 'A complete admin-style layout with operating metrics.' },
      { name: 'E-Commerce Dashboard Template', href: '/templates/e-commerce-dashboard', reason: 'Order, conversion, and inventory-oriented admin surface.' },
      { name: 'Docs', href: '/docs', reason: 'Use docs URLs as agent-readable implementation references.' },
    ],
    steps: [
      'Choose the closest dashboard template to your product category.',
      'Replace the sample metrics with the few numbers your user actually checks.',
      'Keep the page focused: fewer high-signal cards beat a wall of charts.',
    ],
    faq: [
      { question: 'Is VectorMotion a full admin framework?', answer: 'No. It is a dashboard block library. Keep your own auth, data, routing, and product logic.' },
      { question: 'Why use blocks instead of a large template?', answer: 'Blocks let you assemble only the dashboard pieces that support your product goal, without overbuilding.' },
      { question: 'Can agencies use these in client dashboards?', answer: 'Yes. VectorMotion is MIT licensed, so client and commercial work is fine.' },
    ],
    cta: { label: 'View dashboard templates', href: '/templates' },
  },
  {
    slug: 'animated-dashboard-components',
    title: 'Animated Dashboard Components Without the Noise',
    description:
      'Use animation in dashboard UI to explain state, change, and hierarchy instead of adding decorative motion everywhere.',
    audience: 'Developers and designers building dashboards that need to feel polished without distracting users.',
    primaryKeyword: 'animated dashboard components',
    secondaryKeywords: ['motion dashboard components', 'animated React dashboard UI', 'dashboard animation UI'],
    updatedAt: '2026-07-31',
    hero:
      'Dashboard animation should help users scan, not show off. VectorMotion focuses on cards and panels where motion supports state, hierarchy, and product trust.',
    pains: [
      'Over-animated dashboards feel noisy and slow.',
      'Static dashboards can feel unfinished when key states change.',
      'Teams need polished UI without turning the dashboard into a landing-page demo.',
    ],
    blocks: [
      { name: 'Templates', href: '/templates', reason: 'See motion inside full dashboard surfaces.' },
      { name: 'AI/ML Blocks', href: '/docs/ai-ml/active-model-card', reason: 'Useful for live model state and metrics.' },
      { name: 'Finance Blocks', href: '/docs/finance/finance-mrr-card', reason: 'Use movement around trend and metric context.' },
    ],
    steps: [
      'Animate only the state changes that matter.',
      'Keep layout stable so metrics remain readable.',
      'Use motion to guide attention to change, alerts, or progress.',
      'Avoid adding new animation just because the library supports it.',
    ],
    faq: [
      { question: 'Should every dashboard block animate?', answer: 'No. Animation should support comprehension. If it does not clarify state or hierarchy, skip it.' },
      { question: 'Does animation hurt dashboard usability?', answer: 'It can if overused. The goal is subtle motion tied to real dashboard states.' },
      { question: 'Where is animation most useful?', answer: 'Metric changes, loading states, alerts, progress, and status transitions are the best candidates.' },
    ],
    cta: { label: 'See animated templates', href: '/templates' },
  },
  {
    slug: 'cursor-dashboard-ui',
    title: 'Dashboard UI Blocks for Cursor Workflows',
    description:
      'Give Cursor concrete VectorMotion dashboard URLs so it can assemble product dashboards instead of inventing the same cards again.',
    audience: 'Builders using Cursor to ship SaaS, analytics, admin, finance, or AI product dashboards.',
    primaryKeyword: 'Cursor dashboard UI',
    secondaryKeywords: ['Cursor dashboard components', 'AI coding dashboard UI', 'dashboard blocks for Cursor'],
    updatedAt: '2026-07-31',
    hero:
      'Cursor works better when it has concrete UI references. VectorMotion gives it dashboard block URLs, industry categories, and page patterns to compose from.',
    pains: [
      'Prompting from scratch produces unstable visual decisions.',
      'Cursor can waste edits on styling before it understands the dashboard goal.',
      'Teams need reusable links they can drop into prompts and tickets.',
    ],
    blocks: [
      { name: 'Getting Started', href: '/docs/getting-started', reason: 'Agent-friendly setup and install context.' },
      { name: 'Finance MRR Card', href: '/docs/finance/finance-mrr-card', reason: 'Concrete finance dashboard reference.' },
      { name: 'Article: AI-ready blocks', href: '/articles/ai-ready-react-dashboard-blocks', reason: 'Explains the workflow before implementation.' },
    ],
    steps: [
      'Open the VectorMotion docs page that matches your dashboard type.',
      'Paste the URL into Cursor with your route, data shape, and target user.',
      'Ask for a minimal dashboard page first, then iterate on missing states.',
      'Do not ask Cursor to add features unrelated to the dashboard surface.',
    ],
    faq: [
      { question: 'Does VectorMotion integrate directly with Cursor?', answer: 'No direct integration is needed. Use VectorMotion docs and routes as concrete UI references in Cursor prompts.' },
      { question: 'What should I paste into Cursor?', answer: 'Paste the relevant VectorMotion docs URL, your target route, your data shape, and the dashboard outcome you need.' },
      { question: 'Is this a prompt generator?', answer: 'No. This page is only an SEO and workflow landing page, not a new tool feature.' },
    ],
    cta: { label: 'Open getting started docs', href: '/docs/getting-started' },
  },
  {
    slug: 'shadcn-dashboard-blocks',
    title: 'shadcn Dashboard Blocks for React Dashboards',
    description:
      'Use VectorMotion with shadcn-style workflows to add dashboard blocks to React apps without starting from blank UI.',
    audience: 'Developers who already use shadcn-style component workflows and want dashboard-specific blocks.',
    primaryKeyword: 'shadcn dashboard blocks',
    secondaryKeywords: ['shadcn dashboard components', 'React dashboard blocks shadcn', 'dashboard registry components'],
    updatedAt: '2026-07-31',
    hero:
      'If your app already uses a component registry workflow, VectorMotion gives you dashboard-specific surfaces to evaluate, install, and adapt instead of designing every analytics card manually.',
    pains: [
      'Base UI components still leave the dashboard patterns to you.',
      'Teams need domain-specific blocks for finance, AI, ecommerce, education, and healthcare.',
      'Dashboard pages need examples that are closer to production than isolated buttons and inputs.',
    ],
    blocks: [
      { name: 'Getting Started', href: '/docs/getting-started', reason: 'Registry setup and install flow.' },
      { name: 'Docs', href: '/docs', reason: 'Browse installable and preview blocks.' },
    ],
    steps: [
      'Use the docs to find a block that matches your dashboard need.',
      'Install free blocks first to validate fit.',
      'Buy only when the block saves enough implementation time to justify it.',
    ],
    faq: [
      { question: 'Is VectorMotion a replacement for shadcn/ui?', answer: 'No. It complements that workflow with dashboard-specific blocks and templates.' },
      { question: 'Can I evaluate blocks before paying?', answer: 'Yes. The soft paywall keeps free and preview surfaces visible so buyers can judge fit before paying.' },
      { question: 'Why use dashboard blocks instead of base components?', answer: 'Dashboard blocks encode the card, chart, label, and state patterns that base components leave for you to assemble.' },
    ],
    cta: { label: 'Start with free docs', href: '/docs/getting-started' },
  },
];

export function getUseCase(slug: string) {
  return useCases.find((useCase) => useCase.slug === slug);
}
