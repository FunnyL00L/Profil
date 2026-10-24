import React from 'react';
import { TECH_STACK_CATEGORIES as DEFAULT_STACK } from '../../data/portfolioData';
import { StackCategory } from '../../types';

interface StackSectionProps {
  stackCategories?: StackCategory[];
}

export const StackSection: React.FC<StackSectionProps> = ({ stackCategories }) => {
  const list = stackCategories && stackCategories.length > 0 ? stackCategories : DEFAULT_STACK;

  return (
    <section className="flex flex-col gap-6" id="kemampuan">
      <div className="flex items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">KEAHLIAN TEKNIS & TECH STACK</span>
        </div>
        <span>COMPREHENSIVE COMPETENCIES</span>
      </div>

      {/* Tiers List */}
      <div className="flex flex-col gap-8">
        {list.map((cat, idx) => (
          <div key={idx} className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-mono tracking-wider text-[#a1a1aa]">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color || '#c084fc' }} />
                {cat.tier}
              </span>
              <span className="font-bold" style={{ color: cat.color || '#c084fc' }}>
                {cat.title}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-xl bg-[#09090b]/90 border border-[#27272a] flex items-center justify-between hover:border-[#3f3f46] transition-all"
                >
                  <div className="pr-3">
                    <p className="font-bold text-white text-sm">{skill.name}</p>
                    <p className="text-xs text-[#71717a] font-mono mt-0.5">{skill.description}</p>
                  </div>
                  <span
                    className="font-mono font-bold text-xs px-2.5 py-1 rounded border shrink-0"
                    style={{
                      color: cat.color || '#c084fc',
                      backgroundColor: `${cat.color || '#c084fc'}15`,
                      borderColor: `${cat.color || '#c084fc'}35`
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Methodology & Scientific Research Section */}
      <div className="p-4 sm:p-5 rounded-xl bg-[#0c0c0f] border border-[#27272a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-2">
        <div>
          <span className="text-xs font-mono text-[#c084fc] uppercase font-bold block mb-1">
            Metodologi & Standar Riset:
          </span>
          <p className="text-xs text-[#a1a1aa] leading-relaxed">
            Penerapan Multimedia Development Life Cycle (MDLC), Evaluasi Usability UEQ-26, Validasi Matriks Gregory, dan Mendeley APA 7th.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-[#4ade80] shrink-0">
          <span className="px-2.5 py-1 rounded bg-[#22c55e]/15 border border-[#22c55e]/30">MDLC</span>
          <span className="px-2.5 py-1 rounded bg-[#22c55e]/15 border border-[#22c55e]/30">UEQ-26</span>
          <span className="px-2.5 py-1 rounded bg-[#22c55e]/15 border border-[#22c55e]/30">Matriks Gregory</span>
        </div>
      </div>
    </section>
  );
};
