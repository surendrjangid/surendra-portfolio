import type { ScopeSelection, ScopeEstimate } from '../types/portfolio.ts';

const BASE_RATES: Record<ScopeSelection['projectType'], { minWeeks: number; maxWeeks: number; baseMinCost: number; baseMaxCost: number }> = {
  web_app: { minWeeks: 3, maxWeeks: 6, baseMinCost: 40000, baseMaxCost: 85000 },
  ecommerce: { minWeeks: 4, maxWeeks: 8, baseMinCost: 50000, baseMaxCost: 110000 },
  api_system: { minWeeks: 3, maxWeeks: 7, baseMinCost: 35000, baseMaxCost: 80000 },
  consulting_audit: { minWeeks: 1, maxWeeks: 2, baseMinCost: 18000, baseMaxCost: 40000 },
};

const TIER_MULTIPLIERS: Record<ScopeSelection['scopeTier'], number> = {
  mvp: 1.0,
  growth: 1.5,
  enterprise: 2.2,
};

const URGENCY_MULTIPLIERS: Record<ScopeSelection['urgency'], number> = {
  flexible: 0.95,
  standard: 1.0,
  accelerated: 1.3,
};

export const FEATURE_COSTS: Record<string, { label: string; addedWeeks: number; addedCost: number }> = {
  auth_rbac: { label: 'Auth & Multi-Role Permissions (RBAC)', addedWeeks: 0.5, addedCost: 8500 },
  payments_billing: { label: 'Razorpay / Stripe & Checkout Flow', addedWeeks: 0.75, addedCost: 13000 },
  realtime_websockets: { label: 'Real-time WebSockets / Live Streaming', addedWeeks: 0.75, addedCost: 14000 },
  data_pipeline: { label: 'ETL Pipelines / Cloud Data Ingestion', addedWeeks: 1.0, addedCost: 17000 },
  ai_integration: { label: 'LLM / Multimodal AI Integration', addedWeeks: 0.75, addedCost: 15000 },
  ci_cd_iac: { label: 'Automated CI/CD & Terraform Infrastructure', addedWeeks: 0.5, addedCost: 10000 },
  seo_performance: { label: 'Sub-second Core Web Vitals & Advanced SEO', addedWeeks: 0.5, addedCost: 8500 },
};

export function calculateScopeEstimate(selection: ScopeSelection): ScopeEstimate {
  const base = BASE_RATES[selection.projectType] || BASE_RATES.web_app;
  const tierMultiplier = TIER_MULTIPLIERS[selection.scopeTier] || 1.0;
  const urgencyMultiplier = URGENCY_MULTIPLIERS[selection.urgency] || 1.0;

  let extraWeeks = 0;
  let extraCost = 0;
  const deliverablesSummary: string[] = [];

  // Base deliverables
  if (selection.projectType === 'web_app') {
    deliverablesSummary.push('Production Next.js/React frontend with Tailwind CSS');
    deliverablesSummary.push('REST/tRPC API endpoints with TypeScript strict schemas');
  } else if (selection.projectType === 'ecommerce') {
    deliverablesSummary.push('Modern headless e-commerce catalog with search & filters');
    deliverablesSummary.push('Inventory sync, cart state management, checkout integration');
  } else if (selection.projectType === 'api_system') {
    deliverablesSummary.push('High-throughput REST/GraphQL/gRPC microservices');
    deliverablesSummary.push('PostgreSQL/Redis caching & database migration scripts');
  } else {
    deliverablesSummary.push('Complete architecture & performance audit report');
    deliverablesSummary.push('Actionable remediation PRs and security roadmap');
  }

  // Feature add-ons
  for (const featureKey of selection.features) {
    const feat = FEATURE_COSTS[featureKey];
    if (feat) {
      extraWeeks += feat.addedWeeks;
      extraCost += feat.addedCost;
      deliverablesSummary.push(feat.label);
    }
  }

  const rawWeeksMin = (base.minWeeks * tierMultiplier + extraWeeks) * (selection.urgency === 'accelerated' ? 0.8 : 1.0);
  const rawWeeksMax = (base.maxWeeks * tierMultiplier + extraWeeks * 1.2) * (selection.urgency === 'accelerated' ? 0.85 : 1.0);

  const rawCostMin = (base.baseMinCost * tierMultiplier + extraCost) * urgencyMultiplier;
  const rawCostMax = (base.baseMaxCost * tierMultiplier + extraCost * 1.2) * urgencyMultiplier;

  // Complexity score (1 to 10 scale)
  const complexityScore = Math.min(
    10,
    Math.max(
      1,
      Math.round((tierMultiplier * 3.5) + (selection.features.length * 0.8) + (selection.urgency === 'accelerated' ? 1.5 : 0))
    )
  );

  let recommendedArchitecture = 'Next.js 15 App Router + Node.js/TypeScript + Supabase/PostgreSQL';
  if (selection.projectType === 'api_system' || complexityScore >= 8) {
    recommendedArchitecture = 'Microservices in Go/Node.js + PostgreSQL + Redis + Docker/K8s on Cloud Run';
  } else if (selection.projectType === 'ecommerce') {
    recommendedArchitecture = 'Next.js Commerce + Stripe API + Tailwind CSS + Edge Caching';
  } else if (selection.projectType === 'consulting_audit') {
    recommendedArchitecture = 'Lighthouse CI + Datadog APM + SonarQube Static Analysis + RFC Spec';
  }

  return {
    estimatedWeeksMin: Math.max(1, Math.round(rawWeeksMin)),
    estimatedWeeksMax: Math.max(1, Math.round(rawWeeksMax)),
    estimatedCostMin: Math.round(rawCostMin / 100) * 100,
    estimatedCostMax: Math.round(rawCostMax / 100) * 100,
    complexityScore,
    recommendedArchitecture,
    deliverablesSummary,
  };
}
