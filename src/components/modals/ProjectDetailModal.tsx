import React from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Project } from '../../types';
import { PROFILE_INFO as DEFAULT_PROFILE } from '../../data/portfolioData';
import { ProfileInfo } from '../../data/supabaseData';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  profileInfo?: ProfileInfo;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose, profileInfo }) => {
  if (!project) return null;
  const profile = profileInfo?.name ? profileInfo : DEFAULT_PROFILE;
  const cleanPhone = profile.phone.replace(/[^0-9]/g, '');
  const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.substring(1) : cleanPhone;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div 
        className="relative w-full max-w-2xl rounded-2xl bg-[#0d0d10] border border-[#3f3f46] shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden z-10 flex flex-col max-h-[90vh] my-auto animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
      >
        {/* Cover Image */}
        <div className="relative w-full h-52 sm:h-64 bg-[#18181b] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-black/40 to-transparent" />

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
            aria-label="Tutup Detail"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Badges */}
          <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-black/80 border border-[#3f3f46] font-mono text-[11px] text-[#c084fc] uppercase font-bold">
              {project.category}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-[#22c55e]/20 border border-[#22c55e]/40 font-mono text-[11px] text-[#4ade80] uppercase font-bold">
              {project.badge}
            </span>
            {project.period && (
              <span className="px-2.5 py-0.5 rounded bg-black/80 border border-white/15 font-mono text-[11px] text-[#d4d4d8]">
                {project.period}
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <h2 id="project-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm text-[#a1a1aa] mt-2 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Key Metrics Strip */}
          {project.metrics && (
            <div className="p-3.5 rounded-xl bg-[#141418] border border-[#27272a] flex items-center justify-between text-xs font-mono">
              <span className="text-[#a1a1aa]">Impact & Hasil:</span>
              <span className="text-[#4ade80] font-bold">{project.metrics}</span>
            </div>
          )}

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#121215] border border-[#27272a] space-y-2">
              <div className="text-xs font-mono text-[#c084fc] uppercase font-bold">Tantangan / Problem</div>
              <p className="text-xs text-[#d4d4d8] leading-relaxed">{project.problem}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#121215] border border-[#27272a] space-y-2">
              <div className="text-xs font-mono text-[#4ade80] uppercase font-bold">Pendekatan / Solusi</div>
              <p className="text-xs text-[#d4d4d8] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Architecture Pillars */}
          {project.architecture && project.architecture.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider">
                Arsitektur & Integrasi Teknis
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.architecture.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-[#141418] border border-[#27272a] text-xs font-mono text-[#e4e4e7]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#c084fc] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="pt-4 border-t border-[#27272a] flex flex-col sm:flex-row items-center justify-between gap-3">
            <a
              href={project.demoUrl || `https://wa.me/${waPhone}?text=Halo%20${encodeURIComponent(profile.name)},%20saya%20tertarik%20dengan%20proyek%20${encodeURIComponent(project.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-white text-black hover:bg-[#f4f4f5] transition-all font-bold text-xs uppercase font-mono tracking-wider flex items-center justify-center gap-2"
            >
              <span>Diskusikan Kasus Ini di WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white transition-all font-mono text-xs uppercase"
            >
              Tutup Pratinjau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
