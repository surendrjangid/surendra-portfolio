import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateScopeEstimate } from './pricing-calculator.ts';
import { filterProjects } from './filter-projects.ts';
import { validateContactForm } from './contact-validator.ts';
import type { ProjectCaseStudy } from '../types/portfolio.ts';

test('calculateScopeEstimate computes accurate timeline and budget for MVP web app', () => {
  const result = calculateScopeEstimate({
    projectType: 'web_app',
    scopeTier: 'mvp',
    features: ['auth_rbac', 'payments_billing'],
    urgency: 'standard',
  });

  assert.ok(result.estimatedWeeksMin >= 3, 'Estimated weeks min should be >= 3');
  assert.ok(result.estimatedCostMin >= 5000, 'Estimated cost should reflect base + features');
  assert.ok(result.deliverablesSummary.length >= 3, 'Should list deliverables');
  assert.ok(result.complexityScore >= 1 && result.complexityScore <= 10, 'Complexity score within 1-10');
});

test('calculateScopeEstimate adjusts for enterprise tier and accelerated urgency', () => {
  const standard = calculateScopeEstimate({
    projectType: 'api_system',
    scopeTier: 'growth',
    features: ['data_pipeline', 'realtime_websockets'],
    urgency: 'standard',
  });

  const accelerated = calculateScopeEstimate({
    projectType: 'api_system',
    scopeTier: 'growth',
    features: ['data_pipeline', 'realtime_websockets'],
    urgency: 'accelerated',
  });

  assert.ok(accelerated.estimatedCostMin > standard.estimatedCostMin, 'Accelerated should cost more');
  assert.ok(accelerated.estimatedWeeksMin <= standard.estimatedWeeksMin, 'Accelerated timeline should be tighter or equal');
});

test('filterProjects correctly filters by category and search term', () => {
  const mockProjects: ProjectCaseStudy[] = [
    {
      id: '1',
      title: 'Aether Risk Platform',
      subtitle: 'Financial risk analytics',
      category: 'web_apps',
      featured: true,
      image: '/mock1.jpg',
      problem: 'High latency in risk calculations',
      solution: 'Next.js + WebSocket streaming',
      result: '68% faster latency',
      metrics: [],
      techStack: ['Next.js', 'TypeScript', 'Tailwind', 'Go'],
      architectureHighlights: [],
      role: 'Lead Architect',
      duration: '4 months',
    },
    {
      id: '2',
      title: 'Aeterna Luxury Shop',
      subtitle: 'Headless e-commerce',
      category: 'ecommerce',
      featured: true,
      image: '/mock2.jpg',
      problem: 'Slow mobile checkout',
      solution: 'Custom Stripe checkout pipeline',
      result: '+142% conversions',
      metrics: [],
      techStack: ['React', 'Stripe', 'Node.js', 'PostgreSQL'],
      architectureHighlights: [],
      role: 'Full-Stack Developer',
      duration: '3 months',
    },
    {
      id: '3',
      title: 'Apex Event Broker',
      subtitle: 'Distributed message bus',
      category: 'engineering',
      featured: true,
      image: '/mock3.jpg',
      problem: 'Event loss under load',
      solution: 'Kafka + Go engine',
      result: '250k events/sec',
      metrics: [],
      techStack: ['Go', 'Kafka', 'Docker'],
      architectureHighlights: [],
      role: 'Systems Engineer',
      duration: '2 months',
    },
  ];

  // Category filter
  const ecomOnly = filterProjects(mockProjects, 'ecommerce');
  assert.equal(ecomOnly.length, 1);
  assert.equal(ecomOnly[0].id, '2');

  // Search filter
  const searchResults = filterProjects(mockProjects, 'all', 'kafka');
  assert.equal(searchResults.length, 1);
  assert.equal(searchResults[0].id, '3');

  // Empty query matches all in category
  const allProjects = filterProjects(mockProjects, 'all', '');
  assert.equal(allProjects.length, 3);
});

test('validateContactForm checks required fields correctly', () => {
  const invalidResult = validateContactForm({
    fullName: 'J',
    email: 'not-an-email',
    company: '',
    serviceInterest: '',
    budgetRange: '$5k - $10k',
    timeline: '1-2 months',
    projectDescription: 'too short',
  });

  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.fullName, 'Should report name error');
  assert.ok(invalidResult.errors.email, 'Should report email error');
  assert.ok(invalidResult.errors.serviceInterest, 'Should report service interest error');
  assert.ok(invalidResult.errors.projectDescription, 'Should report description error');

  const validResult = validateContactForm({
    fullName: 'Sarah Connor',
    email: 'sarah@skynet-defense.com',
    company: 'Skynet Resistance',
    serviceInterest: 'web-development',
    budgetRange: '$10k - $25k',
    timeline: '2-3 months',
    projectDescription: 'We need a high-performance command dashboard with real-time telemetry and access control.',
  });

  assert.equal(validResult.isValid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);
});
