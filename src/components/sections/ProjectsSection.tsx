import React, { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS as DEFAULT_PROJECTS } from '../../data/portfolioData';
import { Project, ProjectCategory } from '../../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  projects?: Project[];
}

const CATEGORIES: ('Semua' | ProjectCategory)[] = [
  'Semua',
  'VR / AR & 3D',
  'IoT & Hardware',
  'Web & Desktop',
  'AI & Systems'
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject, projects }) => {
  const list = projects && projects.length > 0 ? projects : DEFAULT_PROJECTS;
  const [activeCategory, setActiveCategory] = useState<'Semua' | ProjectCategory>('Semua');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return list;
    return list.filter((p) => p.category === activeCategory);
  }, [activeCategory, list]);

  return (
    <section className="flex flex-col gap-6" id="projek">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">DAFTAR PROYEK & PORTOFOLIO</span>
        </div>
        <div className="flex items-center gap-2 text-[#a1a1aa]">
          <span>{filteredProjects.length} DARI {list.length} PROYEK</span>
          <span>•</span>
          <span className="text-[#4ade80]">TERVALIDASI</span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0e0e11] border border-[#27272a] w-fit">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          const count = cat === 'Semua' ? list.length : list.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#c084fc] text-black font-bold shadow-[0_0_14px_rgba(192,132,252,0.35)]'
                  : 'text-[#a1a1aa] hover:text-white hover:bg-[#18181b]'
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded ${isActive ? 'bg-black/20 text-black' : 'bg-[#18181b] text-[#71717a]'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group rounded-xl bg-[#09090b]/90 border border-[#27272a] hover:border-[#a855f7]/60 transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-[0_12px_36px_rgba(168,85,247,0.12)] hover:-translate-y-1"
          >
            {/* Project Image Preview */}
            <div className="relative w-full h-44 bg-[#18181b] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Category Tag */}
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-[#3f3f46] font-mono text-[10px] text-[#c084fc] uppercase font-bold">
                {project.category}
              </span>

              {/* Badge */}
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded font-mono text-[10px] uppercase font-bold backdrop-blur-md bg-[#22c55e]/20 border border-[#22c55e]/40 text-[#4ade80]">
                {project.badge}
              </span>

              {/* Period */}
              {project.period && (
                <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-white/10 font-mono text-[9px] text-[#a1a1aa]">
                  {project.period}
                </span>
              )}
            </div>

            {/* Content Details */}
            <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#c084fc] transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-[#a1a1aa] mt-2 line-clamp-2 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-[#71717a] mb-4">
                  {project.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Explore Button */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full py-2.5 rounded-lg bg-[#18181b] border border-[#27272a] hover:bg-white hover:text-black hover:border-white transition-all text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
                >
                  <span>Detail Spesifikasi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
