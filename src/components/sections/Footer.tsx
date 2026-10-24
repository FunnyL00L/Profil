import React from 'react';
import { ProfileInfo, DEFAULT_PROFILE_INFO } from '../../data/supabaseData';

interface FooterProps {
  profileInfo?: ProfileInfo;
}

export const Footer: React.FC<FooterProps> = ({ profileInfo }) => {
  const profile = profileInfo?.name ? profileInfo : DEFAULT_PROFILE_INFO;

  return (
    <footer className="border-t border-[#27272a] pt-8 pb-12 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#71717a] gap-4">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded bg-[#c084fc]"></span>
        <span className="text-[#a1a1aa]">{profile.name} • PORTFOLIO 2026</span>
      </div>
      <span className="tracking-widest uppercase">{profile.title || 'IT SUPPORT · SOFTWARE ENGINEER · GAME DEVELOPER'}</span>
    </footer>
  );
};
