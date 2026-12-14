import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTechRadarItems, calculateRadarStats, groupRadarByRing } from './tech-radar.ts';
import type { TechRadarItem } from '../types/tech-radar.ts';

const mockItems: TechRadarItem[] = [
  {
    id: 'nextjs',
    name: 'Next.js 15',
    ring: 'core',
    quadrant: 'frontend',
    experienceYears: '6+ yrs',
    summary: 'App Router and RSC',
    productionContext: 'Aether Risk & Aeterna Storefront',
    status: 'Adopted Daily Driver',
    tags: ['react', 'ssr', 'frontend'],
  },
  {
    id: 'golang',
    name: 'Go (Golang)',
    ring: 'supporting',
    quadrant: 'backend',
    experienceYears: '4 yrs',
    summary: 'Concurrent workers',
    productionContext: 'Apex Event Mesh',
    status: 'High Scale Microservices',
    tags: ['backend', 'concurrency'],
  },
  {
    id: 'rust',
    name: 'Rust',
    ring: 'exploring',
    quadrant: 'backend',
    experienceYears: '1.5 yrs',
    summary: 'Wasm and CLI tools',
    productionContext: 'R&D benchmarks',
    status: 'Active Evaluation',
    tags: ['systems', 'wasm'],
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    ring: 'core',
    quadrant: 'data',
    experienceYears: '8+ yrs',
    summary: 'Relational database',
    productionContext: 'All client systems',
    status: 'Enterprise Standard',
    tags: ['sql', 'database'],
  },
];

test('calculateRadarStats computes totals and ring counts correctly', () => {
  const stats = calculateRadarStats(mockItems);
  assert.equal(stats.total, 4);
  assert.equal(stats.coreCount, 2);
  assert.equal(stats.supportingCount, 1);
  assert.equal(stats.exploringCount, 1);
  assert.equal(stats.quadrantCounts.frontend, 1);
  assert.equal(stats.quadrantCounts.backend, 2);
  assert.equal(stats.quadrantCounts.data, 1);
  assert.equal(stats.quadrantCounts.cloud_devops, 0);
});

test('filterTechRadarItems filters by ring correctly', () => {
  const coreOnly = filterTechRadarItems(mockItems, 'core', 'all', '');
  assert.equal(coreOnly.length, 2);
  assert.ok(coreOnly.every((i) => i.ring === 'core'));

  const exploringOnly = filterTechRadarItems(mockItems, 'exploring', 'all', '');
  assert.equal(exploringOnly.length, 1);
  assert.equal(exploringOnly[0].id, 'rust');
});

test('filterTechRadarItems filters by quadrant and search query', () => {
  const backendOnly = filterTechRadarItems(mockItems, 'all', 'backend', '');
  assert.equal(backendOnly.length, 2);

  const searchGo = filterTechRadarItems(mockItems, 'all', 'all', 'golang');
  assert.equal(searchGo.length, 1);
  assert.equal(searchGo[0].name, 'Go (Golang)');

  const searchTag = filterTechRadarItems(mockItems, 'all', 'all', 'wasm');
  assert.equal(searchTag.length, 1);
  assert.equal(searchTag[0].id, 'rust');
});

test('groupRadarByRing organizes items into rings correctly', () => {
  const grouped = groupRadarByRing(mockItems);
  assert.equal(grouped.core.length, 2);
  assert.equal(grouped.supporting.length, 1);
  assert.equal(grouped.exploring.length, 1);
});
