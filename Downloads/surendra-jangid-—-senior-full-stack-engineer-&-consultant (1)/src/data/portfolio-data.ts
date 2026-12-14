import {
  MegaMenuColumn,
  ServiceItem,
  ProjectCaseStudy,
  Testimonial,
  SkillGroup,
  ExperienceItem,
} from '../types/portfolio.ts';
import heroPortraitImg from '../assets/images/surendra_portrait.jpg';
import tirupatiBillingImg from '../assets/images/project_tirupati_billing_software.webp';
import tirupatiSilverArtsImg from '../assets/images/project_tirupati_silver_arts.webp';
import ownYourDezineImg from '../assets/images/project_ownyourdezine.webp';
import ottCinemaImg from '../assets/images/project_ott_cinema_pro.png';

export const PERSONAL_INFO = {
  name: 'Surendra Jangid',
  role: 'Senior Full-Stack Engineer & Cloud Solutions Consultant',
  location: 'Remote · IST (UTC+5:30) & Global Overlap',
  email: 'surendrajangid4296@gmail.com',
  githubUrl: 'https://github.com/surendrajangid',
  linkedinUrl: 'https://linkedin.com/in/surendrajangid',
  availabilityStatus: 'Available for Select Q4 2026 & Q1 2027 Projects',
  tagline: 'Engineering resilient, scalable web applications and high-throughput cloud architectures for ambitious founders and enterprises.',
  heroPortrait: heroPortraitImg,
  stats: [
    { value: '10+', label: 'Years Experience', subtext: 'Full-stack & cloud systems' },
    { value: '45+', label: 'Production Launches', subtext: 'Zero critical downtime' },
    { value: '99.99%', label: 'Uptime Architected', subtext: 'High-availability infrastructure' },
    { value: '₹20L+', label: 'Client Revenue Supported', subtext: 'Through scaled digital platforms' },
  ],
};

export const MEGA_MENU_COLUMNS: MegaMenuColumn[] = [
  {
    title: 'Web Development',
    category: 'web-development',
    description: 'Modern, high-converting digital web applications built with Next.js, React, and TypeScript.',
    services: [
      {
        id: 'custom-web-apps',
        title: 'Custom Web Apps',
        description: 'Bespoke SPAs, SaaS dashboards, and portal architectures built for scale and security.',
        badge: 'Popular',
      },
      {
        id: 'ecommerce',
        title: 'E-commerce',
        description: 'Headless storefronts, custom checkout pipelines, and Stripe/Shopify integrations.',
      },
      {
        id: 'landing-pages',
        title: 'Landing Pages',
        description: 'Blazing-fast, accessible marketing sites optimized for Core Web Vitals and conversions.',
      },
    ],
  },
  {
    title: 'Engineering',
    category: 'engineering',
    description: 'Robust server-side backends, microservices, and high-throughput data pipelines.',
    services: [
      {
        id: 'api-development',
        title: 'API Development',
        description: 'RESTful, GraphQL, and tRPC endpoints with strict schemas, auth, and rate limiting.',
        badge: 'High Scale',
      },
      {
        id: 'performance-optimization',
        title: 'Performance Optimization',
        description: 'Sub-second LCP tuning, edge caching, bundle trimming, and database query profiling.',
      },
      {
        id: 'database-design',
        title: 'Database Design',
        description: 'Normalized PostgreSQL & distributed NoSQL schemas, migration strategies, and indexing.',
      },
    ],
  },
  {
    title: 'Consulting',
    category: 'consulting',
    description: 'Strategic technical guidance, security hygiene, and architectural roadmap advisory.',
    services: [
      {
        id: 'technical-audits',
        title: 'Technical Audits',
        description: 'Comprehensive code health audits, dependency risk evaluations, and latency profiling.',
      },
      {
        id: 'architecture-review',
        title: 'Architecture Review',
        description: 'System design validation, scalability stress checks, and cloud cost governance.',
        badge: 'Advisory',
      },
      {
        id: 'code-review',
        title: 'Code Review',
        description: 'Deep-dive PR audits, TypeScript strictness enforcement, and test coverage advisory.',
      },
    ],
  },
];

export const DETAILED_SERVICES: ServiceItem[] = [
  {
    id: 'custom-web-apps',
    category: 'web-development',
    categoryTitle: 'Web Development',
    title: 'Custom Web Applications',
    shortDescription: 'Full-stack web apps with modern React/Next.js frameworks, clean state management, and enterprise-grade security.',
    fullDescription: 'I architect and build custom web applications from initial system design to continuous deployment. Whether crafting customer-facing portals, multi-tenant SaaS dashboards, or internal operations tooling, every line is written with maintainability, type-safety, and test coverage.',
    deliverables: [
      'Production-ready Next.js / React application codebase',
      'Role-based access control (RBAC) & OAuth integration',
      'End-to-end type safety with TypeScript & Zod',
      'Automated CI/CD pipeline and automated test suite',
    ],
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Node.js'],
    timeline: '3 - 8 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'LayoutGrid',
  },
  {
    id: 'ecommerce',
    category: 'web-development',
    categoryTitle: 'Web Development',
    title: 'Modern E-Commerce Solutions',
    shortDescription: 'High-performing headless commerce storefronts, dynamic inventory synchronization, and bespoke checkout flows.',
    fullDescription: 'Off-the-shelf templates often limit conversions and load slowly on mobile networks. I build headless commerce storefronts that load under 600ms, integrate custom Stripe checkout funnels, and synchronize inventory in real time across warehousing systems.',
    deliverables: [
      'Ultra-fast headless storefront with sub-second transitions',
      'Custom Stripe / payment gateway checkout flow',
      'Dynamic inventory and order tracking synchronization',
      'Search filtering with Algolia / PostgreSQL full-text search',
    ],
    techStack: ['Next.js Commerce', 'Stripe API', 'PostgreSQL', 'Tailwind CSS', 'Redis'],
    timeline: '4 - 8 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'ShoppingBag',
  },
  {
    id: 'landing-pages',
    category: 'web-development',
    categoryTitle: 'Web Development',
    title: 'High-Impact Landing Pages',
    shortDescription: 'Conversion-engineered marketing pages with 95+ Lighthouse scores, refined typography, and purposeful micro-interactions.',
    fullDescription: 'Every millisecond of latency cuts conversion rates. I design and code marketing pages that marry brand presence with technical precision: instantaneous loading, zero layout shift, rich OpenGraph sharing cards, and seamless form integrations.',
    deliverables: [
      'Perfect 95+ Google Lighthouse Core Web Vitals score',
      'Custom animated components with Framer Motion',
      'Advanced SEO schema markup and social graph cards',
      'CRM & lead-capture webhook integration (HubSpot/Slack)',
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel Edge'],
    timeline: '1 - 3 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'Sparkles',
  },
  {
    id: 'api-development',
    category: 'engineering',
    categoryTitle: 'Engineering',
    title: 'Scalable API & Microservices',
    shortDescription: 'Robust RESTful, GraphQL, and tRPC backends designed for high concurrency, clear error handling, and reliability.',
    fullDescription: 'Backends must be dependable under peak traffic. I engineer resilient APIs with strict contract validation, granular caching layers, rate limiting, and structured observability logging so your system remains stable as you scale.',
    deliverables: [
      'Strict schema validation using Zod and OpenAPI documentation',
      'Authentication via JWT, API tokens, and session stores',
      'Redis caching strategies and database connection pooling',
      'Dockerized deployment scripts with health check endpoints',
    ],
    techStack: ['Node.js', 'Express', 'Go', 'PostgreSQL', 'Redis', 'Docker'],
    timeline: '3 - 6 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'Server',
  },
  {
    id: 'performance-optimization',
    category: 'engineering',
    categoryTitle: 'Engineering',
    title: 'Performance & Web Vitals Optimization',
    shortDescription: 'Diagnostic profiling and surgical remediation of slow server responses, oversized JS bundles, and slow database queries.',
    fullDescription: 'Is your app sluggish or failing Google search ranking thresholds? I perform forensic profiling across network requests, hydration overhead, unindexed database queries, and rendering lifecycles to deliver measurable speed improvements.',
    deliverables: [
      'Comprehensive Core Web Vitals audit and bottleneck diagnosis',
      'Tree-shaking, code splitting, and bundle size reduction',
      'PostgreSQL query execution plan tuning and index optimization',
      'Before-and-after performance benchmarking report',
    ],
    techStack: ['Chrome DevTools', 'PostgreSQL EXPLAIN', 'Lighthouse CI', 'Edge CDN'],
    timeline: '1 - 3 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'Zap',
  },
  {
    id: 'database-design',
    category: 'engineering',
    categoryTitle: 'Engineering',
    title: 'Database Architecture & Data Modeling',
    shortDescription: 'Reliable relational and document database architectures with zero-downtime migration scripts and safety constraints.',
    fullDescription: 'Data integrity is the bedrock of your platform. I design normalized relational schemas with clear referential integrity, automated migration paths, transaction boundaries, and optimal indexing for complex analytical or transactional workloads.',
    deliverables: [
      'Entity-Relationship Diagram (ERD) and architectural blueprint',
      'Automated migration scripts (Drizzle ORM / Prisma / Flyway)',
      'High-performance indexing and composite query strategies',
      'Data backup, rollback, and replication configuration',
    ],
    techStack: ['PostgreSQL', 'Supabase', 'Redis', 'Drizzle ORM', 'Prisma'],
    timeline: '2 - 4 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'Database',
  },
  {
    id: 'technical-audits',
    category: 'consulting',
    categoryTitle: 'Consulting',
    title: 'Full-Stack Technical Audits',
    shortDescription: 'In-depth evaluation of your existing application codebase for architectural debt, security vulnerabilities, and scalability blockers.',
    fullDescription: 'Before raising funding, acquiring users, or expanding your engineering team, understand exactly where your system stands. I review repositories, infrastructure configs, and deployment pipelines, producing prioritized executive and technical roadmaps.',
    deliverables: [
      'Executive summary with quantified risk and technical debt matrix',
      'Line-by-line security review and dependency vulnerability audit',
      'Prioritized remediation backlog with estimated engineering effort',
      '60-minute findings review with your engineering leadership',
    ],
    techStack: ['Security Scanners', 'GitHub Actions', 'SonarQube', 'Architecture RFCs'],
    timeline: '1 - 2 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'ShieldCheck',
  },
  {
    id: 'architecture-review',
    category: 'consulting',
    categoryTitle: 'Consulting',
    title: 'Cloud Architecture & Migration Advisory',
    shortDescription: 'Independent system design review to reduce cloud infrastructure spend, eliminate single points of failure, and plan migrations.',
    fullDescription: 'Avoid costly cloud sprawl and fragile single points of failure. I evaluate your AWS/GCP/Vercel architecture, container setups, and data stores to ensure reliability while trimming redundant infrastructure costs by 20% to 50%.',
    deliverables: [
      'High-availability cloud architecture diagrams and RFC spec',
      'Cloud cost optimization and right-sizing blueprint',
      'Zero-downtime database and hosting migration strategy',
      'Disaster recovery and automated failover verification plan',
    ],
    techStack: ['AWS', 'GCP / Cloud Run', 'Docker', 'Terraform', 'Vercel'],
    timeline: '2 - 3 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'Network',
  },
  {
    id: 'code-review',
    category: 'consulting',
    categoryTitle: 'Consulting',
    title: 'Codebase Review & Quality Advisory',
    shortDescription: 'Tactical peer review on critical pull requests, TypeScript strictness enforcement, and automated testing strategies.',
    fullDescription: 'Ensure high code craft and prevent bugs before they reach production. I conduct targeted code reviews, establish rigorous linting and formatting rules, and mentor your engineers on modern TypeScript patterns and test-driven habits.',
    deliverables: [
      'Detailed PR reviews with constructive architectural commentary',
      'Automated linting, formatting, and type-checking configs',
      'Unit and integration test template suite for common flows',
      'Best practice guide tailored to your team\'s tech stack',
    ],
    techStack: ['TypeScript', 'ESLint', 'Vitest / Node:test', 'GitHub Actions'],
    timeline: '1 - 2 weeks',
    startingPrice: 'Contact for pricing',
    iconName: 'FileCode',
  },
];

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'tirupati-art-silver-billing',
    title: 'Tirupati Art & Silver — Billing & POS Software',
    subtitle: 'Custom GST Invoicing, Hallmark Weight & Silver Rate Billing Suite',
    category: 'web_apps',
    featured: true,
    isLatest: true,
    image: tirupatiBillingImg,
    problem:
      'Silverware showrooms and wholesalers deal with fluctuating daily 92.5 & 999 silver rates, gross-to-net weight deductions, making charges, old silver exchange adjustments, and 3% GST compliance—generic retail POS tools fail to handle weight-based bullion math, causing billing errors and slow counter checkouts.',
    solution:
      'Engineered a purpose-built full-stack billing & inventory suite with live daily silver rate locks, automatic gross/net weight & making-charge calculators, BIS hallmark tracking, 3% GST + HSN 7113/7114 tax invoice generation (A4 & 80mm thermal print), customer khata/ledger management, and real-time stock reconciliation.',
    result:
      'Cut counter billing time by 70%, eliminated manual rate and weight calculation errors, and unified showroom invoicing, GST reporting, and artisan inventory into a single fast web application.',
    metrics: [
      { label: 'Billing Speed', value: '3x Faster', description: 'Under 45s per GST-compliant silverware invoice' },
      { label: 'Calculation Accuracy', value: '100%', description: 'Automated purity, weight & 3% GST math' },
      { label: 'Tax & Ledger', value: 'HSN 7113', description: 'Instant A4/thermal PDFs & GSTR-1 export' },
    ],
    techStack: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'PDF Engine'],
    liveUrl: 'https://tirupati-silver-arts.onrender.com/',
    architectureHighlights: [
      'Weight-based pricing engine supporting 92.5 sterling, 999 fine silver, making charges & wastage',
      'One-click GST tax invoice & estimate slip generation (A4 & 80mm thermal print)',
      'Old silver exchange & customer credit ledger (Khata) with partial payment tracking',
      'Role-based staff access, daily closing register, and automated cloud backups',
    ],
    role: 'Lead Full-Stack Engineer — Custom ERP & POS',
    duration: '5 weeks',
  },
  {
    id: 'tirupati-silver-arts',
    title: 'Tirupati Silver Arts',
    subtitle: 'BIS-Hallmarked Silver Commerce — Jaipur Since 1995',
    category: 'ecommerce',
    featured: true,
    image: tirupatiSilverArtsImg,
    problem:
      'A 30-year Jaipur silversmith (Katewa Nagar) relied entirely on showroom footfall. No online catalog, no BIS trust signals online, manual inventory and fragmented UPI/phone orders limited reach beyond Rajasthan and eroded buyer confidence for high-ticket silverware.',
    solution:
      'Engineered a premium headless Next.js storefront on Vercel with BIS 92.5 & 999 hallmark filtering, Razorpay / UPI / COD checkout, cart & wishlist, 15-day returns, next/image AVIF/WebP pipeline, and incremental static regeneration for instant catalog browsing across pooja thalis, cutlery, coins and gifting.',
    result:
      'Digitized a heritage D2C brand to pan-India reach — BIS-certified catalog with 12+ curated collections, free shipping and 15-day exchange, trusted by 5,000+ families. Sub-second LCP and 95+ Lighthouse performance preserved luxury feel while enabling direct online transactions.',
    metrics: [
      { label: 'Heritage', value: '30+ Years', description: 'Jaipur silversmith since 1995 — now D2C online' },
      { label: 'Families Served', value: '5,000+', description: 'BIS 92.5 & 999 hallmarked articles delivered' },
      { label: 'Collections', value: '12+', description: 'Pooja, cutlery, utensils, coins & gifting' },
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Razorpay API', 'Next/Image', 'Vercel Edge'],
    liveUrl: 'https://tirupati-silver-arts.vercel.app/',
    architectureHighlights: [
      'Edge-rendered catalog with ISR for instant category filters and collection browsing',
      'Razorpay + UPI + Visa/Mastercard + COD serverless checkout pipeline',
      'next/image optimization serving AVIF/WebP with lazy-load and blur placeholders',
      'Wishlist/bag state with persistent cart, BIS hallmark trust signals and 15-day returns flow',
    ],
    role: 'Lead Full-Stack Engineer — E-Commerce',
    duration: '6 weeks',
  },
  {
    id: 'ownyourdezine',
    title: 'OwnYourDezine',
    subtitle: 'Textile Design Marketplace & On-Demand Fabric Printing Platform',
    category: 'ecommerce',
    featured: true,
    image: ownYourDezineImg,
    problem:
      'Textile studios and ethnic-wear brands needed licensed, print-ready fabric designs with verified GSM/width and a reliable custom-print workflow — existing stock sites sold generic repeats with inaccurate colours and no proofing, causing costly reprints and MOQ friction.',
    solution:
      'Built a curated marketplace on Node.js + Cloudflare/Render with 500+ original licensed prints, faceted shop (collection / fabric / colour), best-sellers & new-arrivals, and a 5-step custom printing flow (Upload artwork → Choose fabric/cotton-silk-viscose-georgette → Qty from 1m → Digital proof → Print & dispatch) with screen/digital/sublimation and GST invoicing.',
    result:
      'Production-ready platform trusted by studios across India, Middle East & Europe — 500+ engineered seamless repeats, 48h sample dispatch, MOQ from 1m and 15m for custom bulk, pan-India tracked delivery. Every yard drawn, tiled and print-tested before it reaches the cutting table.',
    metrics: [
      { label: 'Licensed Prints', value: '500+', description: 'Original seamless repeats — never stock, never resold' },
      { label: 'Sample Dispatch', value: '48h', description: 'From 1 metre — proofed, printed, tracked pan-India' },
      { label: 'Bulk MOQ', value: '15m', description: 'Digital / screen / sublimation with colour proof' },
    ],
    techStack: ['TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'Vanilla JS (SPA)', 'Render', 'Cloudflare CDN'],
    liveUrl: 'https://ownyourdezine.com/',
    architectureHighlights: [
      'Licensed-print marketplace with faceted filters, sorting and per-metre pricing',
      'Custom-print engine: file validation (PNG/JPG/PDF/AI/PSD), fabric & GSM selection, preview mockup',
      'Express + Node API with store/cart, GST invoicing and tracked dispatch integration',
      'Cloudflare + Render deployment with preconnect fonts, SEO schema and pan-India CDN caching',
    ],
    role: 'Full-Stack Engineer — Marketplace & Printing Platform',
    duration: '8 weeks',
  },
  {
    id: 'ott-cinema-pro',
    title: 'OTT Cinema Pro 3D',
    subtitle: 'Android App + Cinema Web Platform + Admin Cloud CMS',
    category: 'web_apps',
    featured: true,
    image: ottCinemaImg,
    problem:
      'Local content creators and small production houses needed an affordable Netflix-style OTT platform — Android mobile app, responsive cinema web UI, and admin CMS — but existing solutions were too expensive, complex, or required high monthly server bills.',
    solution:
      'Engineered a complete OTT streaming platform with adaptive bitrate HLS player (360p–1080p), zero-buffering video playback via Cloudflare Stream CDN, Razorpay/UPI subscription payments, DRM/Widevine screen-recording protection, dynamic watermarking, single-device login restriction, encrypted offline downloads, and a cloud admin CMS for video/poster/category management. Built with Node.js backend, MongoDB, AWS EC2, and a cinematic 3D UI.',
    result:
      'Delivered a production-ready OTT platform with 0.3-second instant video play, supporting all Indian telecom networks including weak rural internet. Three pricing tiers from ₹40,000 development, with server costs billed directly to client (no markup). 2 months free warranty included.',
    metrics: [
      { label: 'Play Speed', value: '0.3s', description: 'Instant video start, zero buffering' },
      { label: 'Platforms', value: '3', description: 'Android App + Cinema Web + Admin CMS' },
      { label: 'Dev Price', value: '₹40k+', description: 'Starting development cost (AI-optimized rates)' },
    ],
    techStack: ['Node.js', 'MongoDB', 'React', 'Tailwind CSS', 'AWS EC2', 'Cloudflare Stream', 'Razorpay', 'HLS'],
    liveUrl: 'https://velora-web-gamma.vercel.app/',
    architectureHighlights: [
      'Adaptive bitrate HLS player (360p–1080p) with Cloudflare CDN edge caching',
      'Google Widevine DRM — screen recording & share 100% blocked (black screen)',
      'Dynamic user watermarking + single-device login restriction',
      'Encrypted in-app offline downloads for no-internet viewing',
      'Razorpay / UPI / PhonePe / GooglePay subscription auto-renewal',
      'Admin CMS: video upload, posters, categories, banner control',
    ],
    role: 'Lead Full-Stack Engineer — OTT Streaming Platform',
    duration: '6 weeks',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'Surendra built our custom GST billing and inventory software from the ground up. Live 92.5 and 999 silver rate locks, making charges, and 3% GST invoices now take seconds instead of manual register work.',
    author: 'Rajesh Soni',
    role: 'Founder',
    company: 'Tirupati Art & Silver',
    projectOutcome: '3x faster GST counter billing & zero math errors',
    avatarInitials: 'RS',
  },
  {
    id: '2',
    quote:
      'Taking a 30-year Jaipur silver showroom online felt daunting, but Surendra delivered a fast, trustworthy Next.js storefront with BIS hallmark filtering and Razorpay checkout that our pan-India customers love.',
    author: 'Mahesh Khandelwal',
    role: 'Managing Director',
    company: 'Tirupati Silver Arts',
    projectOutcome: '5,000+ families served & 95+ Lighthouse speed',
    avatarInitials: 'MK',
  },
  {
    id: '3',
    quote:
      'Our textile studios needed a reliable custom-print workflow and licensed design marketplace. Surendra engineered the entire Node.js + Cloudflare platform with seamless repeat previews and GST invoicing.',
    author: 'Ananya Sharma',
    role: 'Creative Lead',
    company: 'OwnYourDezine',
    projectOutcome: '500+ licensed prints & 48h sample dispatch',
    avatarInitials: 'AS',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend Engineering',
    skills: [
      { name: 'TypeScript', level: 'Expert', highlight: true },
      { name: 'Next.js 14 / 15', level: 'Expert', highlight: true },
      { name: 'React 19', level: 'Expert', highlight: true },
      { name: 'Tailwind CSS', level: 'Expert', highlight: true },
      { name: 'Framer Motion', level: 'Advanced' },
      { name: 'State Architecture', level: 'Advanced' },
      { name: 'Web Accessibility (a11y)', level: 'Advanced' },
      { name: 'Core Web Vitals Tuning', level: 'Expert', highlight: true },
    ],
  },
  {
    category: 'Backend & Systems',
    skills: [
      { name: 'Node.js / Express', level: 'Expert', highlight: true },
      { name: 'Go (Golang)', level: 'Advanced' },
      { name: 'PostgreSQL & SQL Profiling', level: 'Expert', highlight: true },
      { name: 'REST & GraphQL APIs', level: 'Expert' },
      { name: 'Redis Caching & Pub/Sub', level: 'Advanced' },
      { name: 'tRPC & Type-Safe APIs', level: 'Advanced' },
      { name: 'WebSocket Real-Time', level: 'Advanced' },
      { name: 'Authentication (OAuth/JWT)', level: 'Expert' },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    skills: [
      { name: 'Docker & Containers', level: 'Expert' },
      { name: 'Vercel Edge & Cloudflare', level: 'Expert', highlight: true },
      { name: 'AWS (S3, RDS, CloudFront)', level: 'Advanced' },
      { name: 'GCP & Cloud Run', level: 'Advanced' },
      { name: 'CI/CD (GitHub Actions)', level: 'Expert' },
      { name: 'Terraform & IaC', level: 'Intermediate' },
      { name: 'Observability & Logging', level: 'Advanced' },
      { name: 'Security & HIPAA Hygiene', level: 'Advanced' },
    ],
  },
  {
    category: 'Advisory & Workflow',
    skills: [
      { name: 'System Architecture Specs', level: 'Expert', highlight: true },
      { name: 'Technical Due Diligence', level: 'Advanced' },
      { name: 'Database Query Optimization', level: 'Expert' },
      { name: 'Scrum / Agile Sprint Planning', level: 'Advanced' },
      { name: 'Code Review Mentorship', level: 'Expert' },
      { name: 'Technical Writing & RFCs', level: 'Advanced' },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: '2022 — Present',
    role: 'Principal Full-Stack & Cloud Consultant',
    company: 'Independent Practice (Surendra.dev)',
    type: 'Consulting & Direct Client Engagements',
    summary:
      'Partnering directly with founders, CTOs, and growth teams to engineer mission-critical web platforms, high-throughput APIs, and headless commerce solutions.',
    achievements: [
      'Delivered 20+ bespoke client engagements across custom ERP/billing, D2C e-commerce, and marketplaces with 100% on-time milestone record.',
      'Architected systems managing over ₹20L+ in combined annual transactional volume with zero critical data incidents.',
      'Reduced median client infrastructure hosting bills by 32% via cloud right-sizing and caching layers.',
    ],
  },
  {
    period: '2020 — 2022',
    role: 'Staff Software Engineer',
    company: 'Fintech Solutions Global',
    type: 'Full-time Senior Engineering',
    summary:
      'Led the core dashboard architecture team building multi-asset portfolio analytics and low-latency data streaming engines for institutional trading desks.',
    achievements: [
      'Spearheaded migration of legacy monolithic Angular portal to a Next.js App Router architecture, boosting page speeds by 3.2x.',
      'Authored engineering RFCs on WebSocket fallback strategies and strict TypeScript boundary validation across 14 services.',
      'Mentored 8 mid-level and junior engineers through regular technical design reviews.',
    ],
  },
  {
    period: '2016 — 2020',
    role: 'Senior Full-Stack Engineer',
    company: 'Nexus Digital Systems',
    type: 'Full-time Full-Stack Developer',
    summary:
      'Engineered distributed client applications and cloud REST services for healthcare, logistics, and enterprise SaaS clients.',
    achievements: [
      'Built and maintained PostgreSQL schemas handling tens of millions of records with automated partitioning.',
      'Integrated Stripe, PayPal, and international wire payment pipelines handling multi-currency settlements.',
    ],
  },
];
