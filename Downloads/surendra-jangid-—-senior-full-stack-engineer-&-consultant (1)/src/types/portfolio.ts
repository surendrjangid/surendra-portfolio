export type ServiceCategory = 'web-development' | 'engineering' | 'consulting';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  categoryTitle: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  startingPrice: string;
  iconName: string;
}

export interface MegaMenuColumn {
  title: string;
  category: ServiceCategory;
  description: string;
  services: {
    id: string;
    title: string;
    description: string;
    badge?: string;
  }[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'web_apps' | 'engineering' | 'ecommerce';
  featured: boolean;
  isLatest?: boolean;
  image: string;
  problem: string;
  solution: string;
  result: string;
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  architectureHighlights: string[];
  role: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectOutcome: string;
  avatarInitials: string;
}

export interface SkillGroup {
  category: string;
  skills: {
    name: string;
    level: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  type: string;
  summary: string;
  achievements: string[];
}

export interface ContactFormData {
  fullName: string;
  email: string;
  company: string;
  serviceInterest: string;
  budgetRange: string;
  timeline: string;
  projectDescription: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}

export interface ScopeSelection {
  projectType: 'web_app' | 'ecommerce' | 'api_system' | 'consulting_audit';
  scopeTier: 'mvp' | 'growth' | 'enterprise';
  features: string[];
  urgency: 'flexible' | 'standard' | 'accelerated';
}

export interface ScopeEstimate {
  estimatedWeeksMin: number;
  estimatedWeeksMax: number;
  estimatedCostMin: number;
  estimatedCostMax: number;
  complexityScore: number;
  recommendedArchitecture: string;
  deliverablesSummary: string[];
}
