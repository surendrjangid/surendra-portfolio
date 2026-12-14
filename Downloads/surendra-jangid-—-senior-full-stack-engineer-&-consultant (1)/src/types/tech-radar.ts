export type RadarRing = 'core' | 'supporting' | 'exploring';
export type RadarQuadrant = 'frontend' | 'backend' | 'data' | 'cloud_devops';

export interface TechRadarItem {
  id: string;
  name: string;
  ring: RadarRing;
  quadrant: RadarQuadrant;
  experienceYears: string;
  summary: string;
  productionContext: string;
  status: string;
  tags: string[];
}

export interface RadarStats {
  total: number;
  coreCount: number;
  supportingCount: number;
  exploringCount: number;
  quadrantCounts: Record<RadarQuadrant, number>;
}
