# Surendra Jangid — Senior Full-Stack Engineer & Consultant Portfolio

A modern, high-performance freelance developer portfolio designed to convert high-value clients and engineering leadership.

Inspired by enterprise-grade navigation structures (thin utility bar, sticky header, and 3-column "Services" mega-menu dropdown), styled with a bespoke dark navy, white, and electric sky palette.

---

## 🚀 Quick Start (Run Locally)

### 1. Prerequisites
- Node.js 20+ (Node 22 recommended)
- npm or pnpm / bun

### 2. Installation & Launch
```bash
# Clone the repository and navigate into the folder
cd portfolio

# Install dependencies
npm install

# Run the automated unit tests (Node.js test runner)
npm test

# Start the local development server (running on port 3000)
npm run dev
```

Open your browser to `http://localhost:3000`.

---

## 🚢 Production Deployment (Vercel Recommended)

### Deploy via Vercel CLI:
```bash
# Install Vercel CLI globally if needed
npm install -g vercel

# Deploy directly to production
vercel --prod
```

### Deploy via GitHub & Vercel Dashboard:
1. Push this codebase to a GitHub repository.
2. Sign in to [vercel.com](https://vercel.com) and click **"New Project"**.
3. Import your repository.
4. Framework Preset: **Vite** (or Other).
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**.

---

## 📂 File Architecture

```
├── src/
│   ├── assets/
│   │   └── images/                     # Generated high-resolution project showcases & headshots
│   │       ├── hero_developer_portrait_*.jpg
│   │       ├── project_fintech_dashboard_*.jpg
│   │       ├── project_ecommerce_platform_*.jpg
│   │       └── project_healthtech_cloud_*.jpg
│   ├── components/
│   │   ├── navigation/
│   │   │   ├── UtilityBar.tsx          # Top utility bar (GitHub, LinkedIn, Email, Hire Me link)
│   │   │   ├── MainHeader.tsx          # Sticky header with 3-zone contract & mobile drawer
│   │   │   ├── MegaMenu.tsx            # 3-column services mega-menu dropdown with discovery callout
│   │   │   └── Footer.tsx              # 5-column footer with quick links, social profiles, SLA
│   │   └── sections/
│   │       ├── HeroSection.tsx         # 2-column hero split, portrait, 4-column KPI strip
│   │       ├── ServicesSection.tsx     # Web Dev, Engineering & Consulting cards + pre-fill inquiry
│   │       ├── ProjectsSection.tsx     # Case studies (Problem, Solution, Outcome, Tech Stack)
│   │       ├── ProjectModal.tsx        # Deep-dive architectural case study modal dialog
│   │       ├── ProjectEstimator.tsx    # Interactive scope, timeline, and pricing calculator
│   │       ├── TechRadar.tsx           # Dynamic Tech Radar with Core/Supporting/Exploring tiers
│   │       ├── AboutSection.tsx        # Bio, core specializations, skills matrix, and timeline
│   │       ├── TestimonialsSection.tsx # Attributable client quotes with ROI results
│   │       ├── ContactSection.tsx      # Validated inquiry form, budget selector & direct channels
│   │       └── DeploymentGuideModal.tsx# In-app setup and deployment instructions dialog
│   ├── data/
│   │   ├── portfolio-data.ts           # Centralized copy, projects, services, metrics & skills
│   │   └── tech-radar-data.ts          # Tech Radar technologies across rings and domains
│   ├── types/
│   │   ├── portfolio.ts                # TypeScript strict interfaces and domain types
│   │   └── tech-radar.ts               # Tech Radar interfaces (RadarRing, Quadrant, Stats)
│   ├── utils/
│   │   ├── pricing-calculator.ts       # Pure scope estimation math & architecture blueprints
│   │   ├── filter-projects.ts          # Pure case study search and category filtering
│   │   ├── tech-radar.ts               # Pure Tech Radar filtering and statistics
│   │   ├── contact-validator.ts        # Pure client-side form validation logic
│   │   ├── portfolio-logic.test.ts     # Automated unit test suite (pricing & validation)
│   │   └── tech-radar.test.ts          # Automated unit test suite (radar rings & filters)
│   ├── App.tsx                         # Main page layout & state orchestration
│   ├── index.css                       # Tailwind CSS & custom typography imports
│   └── main.tsx                        # Application mount point
├── index.html                          # Semantic HTML, Open Graph tags & Google Fonts
├── metadata.json                       # Applet capability metadata
├── package.json                        # Scripts & dependencies
└── tsconfig.json                       # Strict TypeScript configuration
```

---

## 🛠️ Customization Guide

- **Personal Information & Copy**: Edit `src/data/portfolio-data.ts` to update your name, email, GitHub/LinkedIn links, bios, and stats.
- **Replacing Images**: Replace files in `/src/assets/images/` or point `PERSONAL_INFO.heroPortrait` and project `image` properties in `src/data/portfolio-data.ts` to your own image URLs.
- **Adding Case Studies**: Add new items to `CASE_STUDIES` in `src/data/portfolio-data.ts`.
- **Modifying Services**: Update `MEGA_MENU_COLUMNS` and `DETAILED_SERVICES` in `src/data/portfolio-data.ts`.
