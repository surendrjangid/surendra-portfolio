import React, { useState } from 'react';
import {
  Compass,
  Search,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  X,
  Code2,
  Server,
  Database,
  Cloud,
} from 'lucide-react';
import { TECH_RADAR_DATA } from '../../data/tech-radar-data.ts';
import { TechRadarItem, RadarRing, RadarQuadrant } from '../../types/tech-radar.ts';
import { filterTechRadarItems, calculateRadarStats } from '../../utils/tech-radar.ts';

const RING_CONFIG: Record<
  RadarRing,
  { label: string; badge: string; color: string; border: string; bg: string; description: string }
> = {
  core: {
    label: 'Core (Adopt)',
    badge: 'Production Core',
    color: 'text-sky-400',
    border: 'border-sky-500/40',
    bg: 'bg-sky-500/10',
    description: 'Mission-critical daily drivers with deep architectural mastery and proven production uptime.',
  },
  supporting: {
    label: 'Supporting (Scale)',
    badge: 'Battle-Tested',
    color: 'text-indigo-400',
    border: 'border-indigo-500/40',
    bg: 'bg-indigo-500/10',
    description: 'Specialized systems, languages, and managed cloud platforms used for target scaling needs.',
  },
  exploring: {
    label: 'Exploring (Assess)',
    badge: 'Active R&D',
    color: 'text-teal-400',
    border: 'border-teal-500/40',
    bg: 'bg-teal-500/10',
    description: 'Emerging runtimes, vector indexing, and memory-safe tooling currently under benchmark.',
  },
};

const QUADRANT_CONFIG: Record<
  RadarQuadrant,
  { label: string; icon: React.ReactNode }
> = {
  frontend: {
    label: 'Frontend & UI',
    icon: <Code2 className="w-3.5 h-3.5 text-sky-400" />,
  },
  backend: {
    label: 'Backend & Systems',
    icon: <Server className="w-3.5 h-3.5 text-indigo-400" />,
  },
  data: {
    label: 'Data & Storage',
    icon: <Database className="w-3.5 h-3.5 text-emerald-400" />,
  },
  cloud_devops: {
    label: 'Cloud & DevOps',
    icon: <Cloud className="w-3.5 h-3.5 text-amber-400" />,
  },
};

export const TechRadar: React.FC = () => {
  const [selectedRing, setSelectedRing] = useState<'all' | RadarRing>('all');
  const [selectedQuadrant, setSelectedQuadrant] = useState<'all' | RadarQuadrant>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<TechRadarItem | null>(null);

  const stats = calculateRadarStats(TECH_RADAR_DATA);
  const displayedItems = filterTechRadarItems(
    TECH_RADAR_DATA,
    selectedRing,
    selectedQuadrant,
    searchQuery
  );

  return (
    <div className="space-y-8 pt-8">
      {/* Header and Explanation */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-800/80">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-semibold text-sky-400 tracking-wide uppercase flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Technology Radar</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Categorized by engineering proficiency & adoption stage.
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            I maintain a living technology radar to distinguish battle-tested daily drivers from specialized architectural tools and emerging R&D benchmarks.
          </p>
        </div>

        {/* Ring Summary Counters */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl shrink-0">
          <div className="px-3 py-1 text-xs text-slate-300">
            <span className="text-sky-400 font-bold font-mono mr-1">{stats.coreCount}</span>
            <span>Core</span>
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <div className="px-3 py-1 text-xs text-slate-300">
            <span className="text-indigo-400 font-bold font-mono mr-1">{stats.supportingCount}</span>
            <span>Supporting</span>
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <div className="px-3 py-1 text-xs text-slate-300">
            <span className="text-teal-400 font-bold font-mono mr-1">{stats.exploringCount}</span>
            <span>Exploring</span>
          </div>
        </div>
      </div>

      {/* Control Filters Bar */}
      <div className="space-y-4">
        {/* Ring Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto max-w-full">
            <button
              onClick={() => setSelectedRing('all')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedRing === 'all'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Rings ({TECH_RADAR_DATA.length})
            </button>
            <button
              onClick={() => setSelectedRing('core')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedRing === 'core'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Core (Adopt)
            </button>
            <button
              onClick={() => setSelectedRing('supporting')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedRing === 'supporting'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Supporting (Scale)
            </button>
            <button
              onClick={() => setSelectedRing('exploring')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedRing === 'exploring'
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Exploring (Assess)
            </button>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech, use cases, tags..."
              aria-label="Search tech radar"
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Quadrant Domain Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-500 font-medium text-[11px] whitespace-nowrap">Domain:</span>
          <button
            onClick={() => setSelectedQuadrant('all')}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              selectedQuadrant === 'all'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Domains
          </button>
          {(Object.keys(QUADRANT_CONFIG) as RadarQuadrant[]).map((q) => (
            <button
              key={q}
              onClick={() => setSelectedQuadrant(q)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedQuadrant === q
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {QUADRANT_CONFIG[q].icon}
              <span>{QUADRANT_CONFIG[q].label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Ring Explanatory Banner if a single ring is selected */}
      {selectedRing !== 'all' && (
        <div className={`p-4 rounded-xl border ${RING_CONFIG[selectedRing].border} ${RING_CONFIG[selectedRing].bg} flex items-center justify-between gap-4 text-xs`}>
          <div className="space-y-0.5">
            <span className={`font-bold ${RING_CONFIG[selectedRing].color} uppercase tracking-wider text-[11px]`}>
              {RING_CONFIG[selectedRing].label}
            </span>
            <p className="text-slate-300 text-xs">
              {RING_CONFIG[selectedRing].description}
            </p>
          </div>
          <button
            onClick={() => setSelectedRing('all')}
            className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer shrink-0"
          >
            Show All
          </button>
        </div>
      )}

      {/* Interactive Grid of Technologies */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedItems.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 text-xs">
            No technologies match your current filters.
            <button
              onClick={() => {
                setSelectedRing('all');
                setSelectedQuadrant('all');
                setSearchQuery('');
              }}
              className="ml-2 text-sky-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          displayedItems.map((item) => {
            const ringInfo = RING_CONFIG[item.ring];
            const quadInfo = QUADRANT_CONFIG[item.quadrant];

            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="bg-[#0b142c] border border-slate-800 hover:border-slate-700/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between space-y-3 cursor-pointer group transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-sky-500"
                tabIndex={0}
                role="button"
                aria-label={`View ${item.name} details`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
              >
                <div className="space-y-2">
                  {/* Top Bar: Quadrant Icon & Ring Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      {quadInfo.icon}
                      <span className="text-[11px] text-slate-400">{quadInfo.label}</span>
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${ringInfo.border} ${ringInfo.bg} ${ringInfo.color}`}
                    >
                      {ringInfo.badge}
                    </span>
                  </div>

                  {/* Name & Experience */}
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-bold text-white group-hover:text-sky-400 transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-[11px] font-mono text-slate-500">
                      {item.experienceYears}
                    </span>
                  </div>

                  {/* Short Summary */}
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Production Context highlight */}
                <div className="pt-2 border-t border-slate-800/70 text-[11px] text-slate-400 flex items-start gap-1.5">
                  <span className="text-sky-400 shrink-0 mt-0.5">›</span>
                  <span className="line-clamp-1 text-slate-300 font-medium">
                    {item.productionContext}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Interactive Detail Modal Dialog */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.name} Technology Profile`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="absolute inset-0" onClick={() => setActiveItem(null)} />

          <div className="relative w-full max-w-lg bg-[#0c152e] border border-slate-700 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-5 z-10 animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${
                      RING_CONFIG[activeItem.ring].border
                    } ${RING_CONFIG[activeItem.ring].bg} ${RING_CONFIG[activeItem.ring].color}`}
                  >
                    {RING_CONFIG[activeItem.ring].badge}
                  </span>
                  <span className="text-xs text-slate-400">
                    {QUADRANT_CONFIG[activeItem.quadrant].label}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{activeItem.name}</h3>
              </div>

              <button
                onClick={() => setActiveItem(null)}
                aria-label="Close dialog"
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Proficiency & Architecture Role
                </div>
                <p className="text-slate-200">{activeItem.summary}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                <div className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider">
                  Production Proof & Context
                </div>
                <p className="text-slate-300">{activeItem.productionContext}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    Years in Production
                  </span>
                  <span className="text-sm font-bold text-white font-mono mt-0.5 block">
                    {activeItem.experienceYears}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                    Adoption Status
                  </span>
                  <span className="text-sm font-bold text-sky-400 mt-0.5 block truncate">
                    {activeItem.status}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Related Domains & Tags
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeItem.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 font-mono text-[11px] border border-slate-700/60"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Close action */}
            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
