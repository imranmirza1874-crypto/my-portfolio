export type PageId = 'home' | 'portfolio' | 'services' | 'about-me' | 'contact';

export type ProjectCategory = 'all' | 'shopify' | 'wordpress' | 'frontend';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  domain: string;
  url: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  primaryLabel: string;
  statusBadge: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  auditSummary: {
    challenge: string;
    execution: string[];
    impact: string;
  };
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  contactCategory: string;
  icon: string;
  accentVariant: 'primary' | 'secondary';
  description: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
}

export interface PricingTier {
  id: string;
  badge: string;
  title: string;
  description: string;
  price: string;
  unit: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
  contactCategory: string;
  contactBudget: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolItem {
  name: string;
  subtitle: string;
  icon: string;
}

export const CONTACT_INFO = {
  brand: 'EMAN',
  fullName: 'Eman',
  role: 'Web Developer (Front-End & Back-End), Graphic Designer & Digital Marketer',
  email: 'aimanmirza485@gmail.com',
  phoneDisplay: '+92 328 6021856',
  whatsappUrl: 'https://wa.me/923286021856',
  location: 'Multan, Pakistan',
  locationExtended: 'Multan, Pakistan (Remote Worldwide)',
  portraitImage: '/src/assets/images/eman_portrait_1796709059470.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'farada-uae',
    title: 'Farada UAE – Luxury Footwear & Accessories',
    shortTitle: 'Farada UAE',
    subtitle: 'Luxury Footwear & Leather',
    domain: 'farada.ae',
    url: 'https://farada.ae/',
    categories: ['shopify', 'frontend'],
    primaryLabel: 'Shopify · Custom Liquid',
    statusBadge: 'Live in UAE',
    description:
      'Luxury Footwear & Accessories E-Commerce Store engineered with bespoke Liquid templates, ultra-refined luxury brand aesthetics, dynamic multi-currency handling, and lightning-fast checkout flow.',
    tags: ['Shopify', 'Custom Liquid', 'Luxury UI', 'Multi-currency'],
    image: '/src/assets/images/farada_uae_showcase_1796709061147.jpg',
    imageAlt: 'Farada UAE Luxury Footwear & Accessories E-Commerce Store',
    metrics: [
      { label: 'Active Status', value: 'Live Store', detail: 'Active in UAE & GCC' },
      { label: 'Reliability', value: '99.9%', detail: 'Uptime & Speed Optimized' },
      { label: 'Mobile Speed', value: '99/100', detail: 'Core Web Vitals Audited' },
      { label: 'Checkout Lift', value: '+38%', detail: 'Conversion Optimization' },
    ],
    auditSummary: {
      challenge:
        'Farada UAE required a luxury-grade online storefront capable of handling GCC multi-currency pricing, rich leather product photography, and rapid mobile checkout without sacrificing page speed.',
      execution: [
        'Engineered custom Shopify Liquid product & collection templates tailored for luxury footwear browsing.',
        'Implemented multi-currency switching (AED, SAR, USD) and streamlined mobile-first cart drawer transitions.',
        'Audited asset delivery and critical CSS to reach a 99/100 mobile speed benchmark within a 10-day sprint.',
      ],
      impact:
        'Delivered a 38% increase in mobile checkout completion and established a scalable storefront for UAE & GCC campaigns.',
    },
  },
  {
    id: 'sole-therapy-uae',
    title: 'Sole Therapy UAE – Modern Footwear & Lifestyle',
    shortTitle: 'Sole Therapy UAE',
    subtitle: 'UAE E-Commerce',
    domain: 'soletherapy.ae',
    url: 'https://soletherapy.ae/',
    categories: ['shopify', 'frontend'],
    primaryLabel: 'E-Commerce · Lifestyle',
    statusBadge: 'Mobile-First UX',
    description:
      'Modern Footwear & Lifestyle Online Store built with frictionless customer journeys, seamless product filtering, lightning-fast loading, and high-performance mobile UI.',
    tags: ['E-Commerce UX', 'Mobile-First', 'Front-End Dev', 'Performance'],
    image: '/src/assets/images/sole_therapy_showcase_1796709059823.jpg',
    imageAlt: 'Sole Therapy UAE Modern Footwear and Lifestyle Store',
    metrics: [
      { label: 'Market', value: 'UAE', detail: 'Nationwide Delivery Ready' },
      { label: 'UX Focus', value: 'Mobile-1st', detail: 'Thumb-Friendly Navigation' },
      { label: 'Turnaround', value: '1–2 wks', detail: 'End-to-End Store Launch' },
      { label: 'Satisfaction', value: '100%', detail: 'Client Approval Rating' },
    ],
    auditSummary: {
      challenge:
        'Sole Therapy needed an energetic, modern storefront that converted paid social traffic from Meta Ads into fast mobile purchases with minimal friction.',
      execution: [
        'Designed a clean, high-contrast lifestyle product showcase with instant size-variant selectors.',
        'Optimized collection filtering and quick-add interactions for thumb-first mobile shoppers.',
        'Integrated Meta Pixel event tracking and conversion-focused landing page hierarchy.',
      ],
      impact:
        'Reduced bounce rates on social ad landing pages and streamlined multi-pair cart building for mobile visitors.',
    },
  },
  {
    id: 'aetrex-uae',
    title: 'Aetrex UAE – Orthopedic & Comfort Footwear',
    shortTitle: 'Aetrex UAE',
    subtitle: 'Health & Footwear',
    domain: 'aetrex.ae',
    url: 'https://aetrex.ae/',
    categories: ['wordpress', 'shopify'],
    primaryLabel: 'WooCommerce & Shopify',
    statusBadge: 'High Conversion',
    description:
      'Orthopedic & Comfort Footwear E-Commerce Website featuring custom catalog architecture, ergonomic product feature breakdowns, interactive sizing guides, and smooth inventory synchronization.',
    tags: ['Custom WooCommerce / Shopify', 'High Conversion', 'Footwear UX'],
    image: '/src/assets/images/aetrex_uae_showcase_1796709062101.jpg',
    imageAlt: 'Aetrex UAE Orthopedic & Comfort Footwear Platform',
    metrics: [
      { label: 'Category', value: 'Orthopedic', detail: 'Ergonomic Product Catalog' },
      { label: 'Architecture', value: 'Custom', detail: 'Dynamic Search & Filters' },
      { label: 'Uptime', value: '99.9%', detail: 'Production Reliability' },
      { label: 'Support', value: 'Full-Stack', detail: 'Inventory Sync Ready' },
    ],
    auditSummary: {
      challenge:
        'Orthopedic footwear shoppers need clear anatomical education, arch-type matching, and confident sizing guidance before completing a purchase online.',
      execution: [
        'Structured product pages around clear ergonomic benefits, insole technology highlights, and size guidance.',
        'Configured fast dynamic search and category navigation across arch support and comfort footwear lines.',
        'Streamlined shipping, COD/card gateway configuration, and automated order status workflows.',
      ],
      impact:
        'Improved shopper confidence on technical comfort products and delivered a reliable, easy-to-manage catalog system.',
    },
  },
];

export const CORE_SERVICES: ServiceOffering[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Front-End & Back-End Web Development',
    shortTitle: 'Front-End & Back-End Web Dev',
    categoryLabel: 'Web & E-Commerce',
    contactCategory: 'Shopify Store',
    icon: 'code',
    accentVariant: 'primary',
    description:
      'Clean HTML/CSS, custom Shopify & WordPress architectures, responsive layouts, and full-stack e-commerce performance built with Google Stitch.',
    deliverables: [
      'Clean HTML & CSS Architecture',
      'Shopify Store Setup & Customization',
      'WordPress & WooCommerce Development',
      'Google Stitch Rapid UI Builds',
    ],
    timeline: '1 – 3 Weeks Typical Delivery',
    idealFor: 'E-commerce brands, retail flagships, and service businesses launching or scaling online.',
  },
  {
    id: 'graphic-design',
    number: '02',
    title: 'Graphic Design & Visual Branding',
    shortTitle: 'Graphic Design & Visual Branding',
    categoryLabel: 'Visual Identity',
    contactCategory: 'Custom Front-End',
    icon: 'palette',
    accentVariant: 'secondary',
    description:
      'High-impact visual identities, Canva brand kits, cohesive digital layouts, and conversion-focused ad creatives.',
    deliverables: [
      'Canva Brand Kits & Templates',
      'Custom Brand Graphics & Banners',
      'Digital Layouts & Visual Hierarchy',
      'Social Media Ad Creatives',
    ],
    timeline: '3 – 7 Days Typical Delivery',
    idealFor: 'Growing brands needing cohesive storefront banners, social kits, and recognizable visual identity.',
  },
  {
    id: 'ai-prompting',
    number: '03',
    title: 'AI & Prompting (Anti-Gravity Design Logic)',
    shortTitle: 'AI & Prompting (Anti-Gravity Design Logic)',
    categoryLabel: 'AI Workflows',
    contactCategory: 'Custom Front-End',
    icon: 'auto_awesome',
    accentVariant: 'primary',
    description:
      'AI-accelerated web design leveraging Google Stitch, Anti-Gravity Design Logic, and precision AI prompt engineering for rapid execution.',
    deliverables: [
      'AI Prompt Engineering',
      'Anti-Gravity Design Logic',
      'AI-Assisted Component Workflows',
      'Rapid Prototyping & Iteration',
    ],
    timeline: '2 – 5 Days Rapid Sprint',
    idealFor: 'Founders and teams wanting production-grade UI prototypes and bespoke web launches in days instead of months.',
  },
  {
    id: 'digital-marketing',
    number: '04',
    title: 'Digital Marketing & Social Media Ads',
    shortTitle: 'Digital Marketing (Facebook & Instagram Ads)',
    categoryLabel: 'Paid Social',
    contactCategory: 'Shopify Store',
    icon: 'campaign',
    accentVariant: 'secondary',
    description:
      'Data-driven Meta Ads campaigns, audience targeting, high-ROAS Facebook & Instagram ad creatives, and full-funnel e-commerce growth.',
    deliverables: [
      'Facebook & Instagram Ads',
      'Meta Ads Campaign Setup',
      'Audience Targeting & Ad Creatives',
      'Conversion-Focused Ad Funnels',
    ],
    timeline: 'Ongoing Campaigns & Launch Setup',
    idealFor: 'Online stores seeking qualified traffic, Meta Pixel attribution, and measurable return on ad spend.',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'shopify-core',
    badge: 'E-Commerce Core',
    title: 'Shopify Store Setup & Theme',
    description:
      'Turnkey Shopify storefront setup, custom styling, catalog organization, and optimized checkout funnel.',
    price: '$800 – $1,500',
    unit: '/ project',
    features: [
      'Custom HTML & CSS Styling',
      'Payment Gateway & Shipping Setup',
      'Product Catalog & Collections',
      'Mobile Checkout Optimization',
      'Meta Pixel & App Integrations',
    ],
    ctaLabel: 'Start Shopify Project',
    contactCategory: 'Shopify Store',
    contactBudget: '$800 – $1,500',
  },
  {
    id: 'wordpress-brand',
    badge: 'Full Web & Brand',
    title: 'WordPress & Visual Branding',
    description:
      'Tailored WordPress business websites paired with Canva brand graphics and responsive digital layouts.',
    price: '$1,200 – $2,500',
    unit: '/ project',
    features: [
      'Custom Responsive WordPress Layouts',
      'Canva Brand Graphics & Banners',
      'Clean HTML & CSS Customization',
      'Facebook & Instagram Ad Setup',
      'Security & Backup Workflow',
    ],
    ctaLabel: 'Build WordPress Site',
    featured: true,
    contactCategory: 'WordPress Website',
    contactBudget: '$1,500 – $3,000',
  },
  {
    id: 'custom-ai',
    badge: 'AI Velocity & Code',
    title: 'Custom Web & AI Prompting',
    description:
      'Handcrafted HTML/CSS websites accelerated with Google Stitch, AI Prompt Engineering, and Anti-Gravity Design Logic.',
    price: '$1,800 – $3,500',
    unit: '/ project',
    features: [
      'Handcrafted HTML & Modern CSS',
      'Google Stitch & AI Prompts Workflow',
      'Anti-Gravity Design Logic',
      'Pixel-Perfect Responsive Fidelity',
      'Meta Ads Ready Landing Pages',
    ],
    ctaLabel: 'Start Custom Project',
    contactCategory: 'Custom Front-End',
    contactBudget: '$3,000+',
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'How fast can an online store or website be launched?',
    answer:
      'Standard Shopify stores and WordPress business sites are typically fully built and launched within 1 to 3 weeks. Using Google Stitch and AI Prompt Engineering workflows, rapid prototyping and production code happen much faster than traditional agency timelines.',
  },
  {
    question: 'Do you handle payment gateway and shipping integrations?',
    answer:
      'Yes. I configure seamless payment gateways (Stripe, PayPal, local payment methods, COD) and integrate regional or international shipping rates, automated notifications, and tax settings to ensure your checkout operates smoothly on day one.',
  },
  {
    question: 'Can you work on existing Shopify or WordPress stores?',
    answer:
      'Absolutely. In addition to new builds, I frequently optimize existing Shopify and WordPress sites, refresh brand graphics in Canva, redesign key landing pages, and set up Meta Ads campaigns.',
  },
  {
    question: 'How do we communicate and track project progress?',
    answer:
      "We collaborate via WhatsApp or email with direct communication, regular staging previews, and clear milestone updates so you're always informed and confident in the delivery.",
  },
];

export const ABOUT_TOOLSTACK: ToolItem[] = [
  { name: 'Front-End & Back-End', subtitle: 'Web Development', icon: 'code' },
  { name: 'Graphic Design', subtitle: 'Visual Branding', icon: 'palette' },
  { name: 'HTML & CSS', subtitle: 'Responsive UI', icon: 'html' },
  { name: 'Shopify Store Creation', subtitle: 'E-Commerce', icon: 'shopping_bag' },
  { name: 'WordPress', subtitle: 'Development', icon: 'web' },
  { name: 'Google Stitch', subtitle: 'Websites', icon: 'auto_awesome' },
  { name: 'AI Prompt Engineering', subtitle: 'AI Workflows', icon: 'psychology' },
  { name: 'Anti-Gravity', subtitle: 'Design Logic', icon: 'integration_instructions' },
  { name: 'Digital Marketing', subtitle: 'Growth Strategy', icon: 'campaign' },
  { name: 'Facebook & IG Ads', subtitle: 'Social Campaigns', icon: 'ads_click' },
  { name: 'Canva', subtitle: 'Brand Assets', icon: 'draw' },
  { name: 'Meta Ads', subtitle: 'Performance Ads', icon: 'trending_up' },
];

export const KEY_STRENGTHS = [
  'Creative Thinking',
  'Quick Learner',
  'Tech Enthusiast',
  'Problem Solving',
  'AI Adaptability',
  'Team Collaboration',
];

export const LANGUAGES = ['Urdu', 'English'];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How quickly can we kick off?',
    answer:
      'Typically within 2 to 5 business days following scope confirmation and initial briefing alignment.',
  },
  {
    question: 'Do you handle both design and store setup?',
    answer:
      'Yes—from Canva visual branding and custom UI to Shopify/WordPress configuration, gateways, and Meta Ads setup.',
  },
  {
    question: 'What deliverables are provided?',
    answer:
      'Production-ready storefront or website, clean responsive HTML/CSS, Canva brand assets, and full handover guidance.',
  },
  {
    question: 'Can you optimize an existing store?',
    answer:
      'Yes, I regularly audit and upgrade existing Shopify and WordPress stores for mobile speed, conversion UX, and visual polish.',
  },
];

export const DISCOVERY_DATES = [
  { day: 'MON', date: '19', full: 'Monday, May 19' },
  { day: 'TUE', date: '20', full: 'Tuesday, May 20' },
  { day: 'WED', date: '21', full: 'Wednesday, May 21' },
  { day: 'THU', date: '22', full: 'Thursday, May 22' },
  { day: 'FRI', date: '23', full: 'Friday, May 23' },
];

export const DISCOVERY_TIMES = ['09:30 AM', '02:00 PM', '04:30 PM'];
