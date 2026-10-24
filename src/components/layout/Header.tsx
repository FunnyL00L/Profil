import React from 'react';
import { MessageSquare } from 'lucide-react';
import { ProfileInfo, DEFAULT_PROFILE_INFO } from '../../data/supabaseData';

interface HeaderProps {
  onOpenChat: () => void;
  isChatOpen: boolean;
  profileInfo?: ProfileInfo;
}

export const Header: React.FC<HeaderProps> = ({ onOpenChat, isChatOpen, profileInfo }) => {
  const profile = profileInfo?.name ? profileInfo : DEFAULT_PROFILE_INFO;
  const initial = profile.name ? profile.name.charAt(0) : 'G';

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-black/80 backdrop-blur-xl border-b border-[#27272a]/80 transition-all">
      <div className="h-14 px-4 sm:px-8 max-w-5xl mx-auto flex items-center justify-between font-mono text-[11px] tracking-wider uppercase text-[#a1a1aa]">
        {/* Brand Monogram & Title */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#18181b] border border-[#3f3f46] flex items-center justify-center font-bold text-white text-xs shadow-[0_0_12px_rgba(255,255,255,0.05)]">
            <span>{initial}</span>
          </div>
          <a href="#bio" className="flex items-center gap-1.5 font-bold tracking-widest text-[#f4f4f5] hover:text-white transition-colors truncate max-w-[200px] sm:max-w-none">
            <span className="truncate">{profile.name}</span>
          </a>
        </div>

        {/* Status & Single Top-Right Launch Chat Action */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-[#71717a]">
            <span>{profile.location || 'BALI, ID'}</span>
            <span>•</span>
            <span className="text-[#4ade80] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse inline-block"></span>
              AVAILABLE FOR HIRE
            </span>
          </div>

          {/* Single Fixed Top-Right Chat Trigger */}
          <button
            type="button"
            onClick={onOpenChat}
            className={`min-h-[32px] px-3.5 py-1 rounded-md transition-all font-bold tracking-wider text-[11px] uppercase flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95 ${
              isChatOpen
                ? 'bg-[#c084fc] text-black shadow-[0_0_16px_rgba(192,132,252,0.4)]'
                : 'bg-white text-black hover:bg-[#e4e4e7]'
            }`}
            aria-label="Buka Chat Box"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LAUNCH CHAT</span>
          </button>
        </div>
      </div>
    </header>
  );
};
