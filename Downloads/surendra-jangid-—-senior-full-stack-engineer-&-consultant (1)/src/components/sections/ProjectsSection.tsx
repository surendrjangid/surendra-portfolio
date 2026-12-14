import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Maximize2,
  Maximize,
} from 'lucide-react';
import { CASE_STUDIES } from '../../data/portfolio-data.ts';
import { ProjectCaseStudy } from '../../types/portfolio.ts';
import { filterProjects, FilterCategory } from '../../utils/filter-projects.ts';
import { ProjectModal } from './ProjectModal.tsx';
import { Reveal } from '../ui/MotionPrimitives.tsx';

interface ProjectsSectionProps {
  onInquireProject: (projectTitle: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onInquireProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState<ProjectCaseStudy | null>(null);

  const displayedProjects = filterProjects(CASE_STUDIES, selectedCategory, searchQuery);

  return (
    <section id="projects" className="py-20 sm:py-28 lg:py-40 border-t border-slate-800/60 bg-[#050912]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20 sm:mb-28">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/8 border border-sky-500/15 text-sky-400 text-xs font-bold mb-4 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" /> Selected Case Studies
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-6">
            Work That Delivers Results
          </h2>
          <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Engineering solutions built for scale, security, and business impact. Each case study below represents a real production platform currently serving customers.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          {displayedProjects.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mb-6">
                <Maximize className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No projects found</h3>
              <p className="text-sm text-slate-400 mb-6">
                Try adjusting your search or filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-sky-400 hover:text-sky-300 underline decoration-sky-500/30 cursor-pointer"
              >
                <ArrowRight className="w-3 h-3" />
                Clear all
              </button>
            </div>
          ) : (
            displayedProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group"
              >
                <article className="bg-[#080e1c] border border-slate-800/60 rounded-3xl overflow-hidden transition-all duration-500 hover:border-slate-500/40 hover:shadow-2xl hover:shadow-sky-900/10">
                  {/* Image */}
                  <div className="relative h-64 sm:h-80 lg:h-[320px] bg-slate-900 overflow-hidden flex items-center justify-center">
                    {project.isLatest && (
                      <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Latest Build</span>
                      </div>
                    )}
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center opacity-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-5">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                        {project.role.split(' — ')[0]}
                      </span>
                      <span className="w-1 h-1 bg-slate-700 rounded-full" />
                      <span className="text-[10px] font-mono text-slate-500">{project.duration}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight leading-tight group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 mb-8 leading-relaxed line-clamp-3">
                      {project.subtitle}
                    </p>

                    {/* Metrics */}
                    <div className="space-y-3 mb-8">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-900/40 border border-slate-800/50">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            {m.label}
                          </div>
                          <div className="text-xl font-black text-white tabular-nums">{m.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="mb-8">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">
                        Tech Stack
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1.5 text-[10px] sm:text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 rounded-lg hover:border-sky-500/40 hover:text-sky-300 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="flex-1 sm:flex-auto py-4 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl transition-all shadow-lg shadow-sky-900/30 flex items-center justify-center gap-2"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      {project.liveUrl && project.liveUrl !== '#' ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-auto py-4 text-sm font-bold text-slate-300 bg-transparent border border-slate-800 hover:border-slate-600 hover:text-white rounded-xl transition-all flex items-center justify-center gap-2"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <button
                          disabled
                          className="flex-1 sm:flex-auto py-4 text-sm font-bold text-slate-600 bg-transparent border border-slate-800 rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          <span>Coming Soon</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Modal Dialog */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onInquireProject={onInquireProject}
      />
    </section>
  );
};
