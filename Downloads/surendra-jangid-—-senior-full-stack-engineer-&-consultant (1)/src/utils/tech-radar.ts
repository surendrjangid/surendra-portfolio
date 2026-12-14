import type { TechRadarItem, RadarRing, RadarQuadrant, RadarStats } from '../types/tech-radar.ts';

export function filterTechRadarItems(
  items: TechRadarItem[],
  ringFilter: 'all' | RadarRing = 'all',
  quadrantFilter: 'all' | RadarQuadrant = 'all',
  searchQuery: string = ''
): TechRadarItem[] {
  const query = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    // Ring filter
    if (ringFilter !== 'all' && item.ring !== ringFilter) {
      return false;
    }

    // Quadrant filter
    if (quadrantFilter !== 'all' && item.quadrant !== quadrantFilter) {
      return false;
    }

    // Search query
    if (!query) return true;

    const inName = item.name.toLowerCase().includes(query);
    const inSummary = item.summary.toLowerCase().includes(query);
    const inContext = item.productionContext.toLowerCase().includes(query);
    const inTags = item.tags.some((t) => t.toLowerCase().includes(query));

    return inName || inSummary || inContext || inTags;
  });
}

export function calculateRadarStats(items: TechRadarItem[]): RadarStats {
  const stats: RadarStats = {
    total: items.length,
    coreCount: 0,
    supportingCount: 0,
    exploringCount: 0,
    quadrantCounts: {
      frontend: 0,
      backend: 0,
      data: 0,
      cloud_devops: 0,
    },
  };

  for (const item of items) {
    if (item.ring === 'core') stats.coreCount++;
    else if (item.ring === 'supporting') stats.supportingCount++;
    else if (item.ring === 'exploring') stats.exploringCount++;

    if (stats.quadrantCounts[item.quadrant] !== undefined) {
      stats.quadrantCounts[item.quadrant]++;
    }
  }

  return stats;
}

export function groupRadarByRing(items: TechRadarItem[]): Record<RadarRing, TechRadarItem[]> {
  const groups: Record<RadarRing, TechRadarItem[]> = {
    core: [],
    supporting: [],
    exploring: [],
  };

  for (const item of items) {
    if (groups[item.ring]) {
      groups[item.ring].push(item);
    }
  }

  return groups;
}
