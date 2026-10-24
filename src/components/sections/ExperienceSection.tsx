import React from 'react';
import { EXPERIENCES as DEFAULT_EXPERIENCES } from '../../data/portfolioData';
import { Experience } from '../../types';
import { CheckCircle2 } from 'lucide-react';

interface ExperienceSectionProps {
  experiences?: Experience[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences }) => {
  const list = experiences && experiences.length > 0 ? experiences : DEFAULT_EXPERIENCES;

  return (
    <section className="flex flex-col gap-6" id="pengalaman">
      <div className="flex items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">PENGALAMAN KERJA</span>
        </div>
        <span>CAREER TRACK RECORD</span>
      </div>

      <div className="flex flex-col divide-y divide-[#27272a] border border-[#27272a] rounded-xl bg-[#09090b]/90">
        {list.map((exp) => (
          <div key={exp.id} className="p-6 sm:p-8 flex flex-col gap-4 hover:bg-[#121215]/50 transition-colors">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c084fc] shadow-[0_0_10px_#c084fc]" />
                <h3 className="text-lg font-bold text-white">{exp.role}</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded border font-mono text-xs font-bold bg-[#18181b] border-[#3f3f46] text-[#c084fc]">
                {exp.period}
              </span>
            </div>

            <p className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider">
              {exp.company} • {exp.location} • {exp.type}
            </p>

            {/* Detailed bullet points */}
            <div className="space-y-2 mt-1">
              {exp.bulletPoints && exp.bulletPoints.length > 0 ? (
                exp.bulletPoints.map((bp, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-[#d4d4d8] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#c084fc] shrink-0 mt-0.5" />
                    <span>{bp}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-[#d4d4d8] leading-relaxed">{exp.description}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-2 font-mono text-[10px] text-[#71717a]">
              {exp.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] text-[#a1a1aa]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
