import React from 'react';
import { PROFILE_INFO as DEFAULT_PROFILE } from '../../data/portfolioData';
import { ProfileInfo } from '../../data/supabaseData';

interface OverviewSectionProps {
  profileInfo?: ProfileInfo;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({ profileInfo }) => {
  const profile = profileInfo?.summary ? profileInfo : DEFAULT_PROFILE;

  return (
    <section className="flex flex-col gap-6 pt-4" id="tentang">
      <div className="flex items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">PROFIL PROFESIONAL</span>
        </div>
        <span>OVERVIEW & PHILOSOPHY</span>
      </div>

      <div className="flex flex-col gap-4 max-w-3xl">
        <h3 className="text-2xl font-bold text-white tracking-tight leading-snug">
          Menghubungkan rekayasa software tangguh dengan{' '}
          <span className="text-[#c084fc]">teknologi imersif</span> dan integrasi IoT.
        </h3>
        <p className="text-[#a1a1aa] leading-relaxed text-sm sm:text-base">
          {profile.summary}
        </p>
      </div>
    </section>
  );
};

