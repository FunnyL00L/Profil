import React from 'react';
import { MessageCircle, Download } from 'lucide-react';
import { HERO_BG_IMAGE as DEFAULT_HERO_BG, AVATAR_IMAGE as DEFAULT_AVATAR, PROFILE_INFO as DEFAULT_PROFILE, SOCIAL_LINKS as DEFAULT_SOCIAL } from '../../data/portfolioData';
import { ProfileInfo, SocialLink } from '../../data/supabaseData';

interface HeroSectionProps {
  onDownloadResume: () => void;
  heroBg?: string;
  avatarImg?: string;
  profileInfo?: ProfileInfo;
  socialLinks?: SocialLink[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDownloadResume,
  heroBg,
  avatarImg,
  profileInfo,
  socialLinks
}) => {
  const profile = profileInfo?.name ? profileInfo : DEFAULT_PROFILE;
  const bg = heroBg || DEFAULT_HERO_BG;
  const avatar = avatarImg || DEFAULT_AVATAR;
  const socials = socialLinks && socialLinks.length > 0 ? socialLinks : DEFAULT_SOCIAL;

  const cleanPhone = profile.phone.replace(/[^0-9]/g, '');
  const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.substring(1) : cleanPhone;

  return (
    <section 
      id="bio"
      className="relative pt-6 sm:pt-10 pb-6 flex flex-col items-center text-center overflow-hidden rounded-3xl"
    >
      {/* FilmCraft Background Canvas & Overlays */}
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl pointer-events-none">
        <img
          src={bg}
          alt="FilmCraft Background Canvas"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter brightness-75 contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/80 to-black" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/60 to-black" />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#9333ea]/35 rounded-full blur-[100px]" />
      </div>

      {/* Tech Status Monospace Bar */}
      <div className="w-full flex items-center justify-between border-b border-[#27272a]/70 pb-3 mb-10 text-[11px] font-mono text-[#71717a] tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="text-[#d4d4d8]">PORTFOLIO & ARCHIVE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#a1a1aa]">{profile.location.toUpperCase() || 'BALI, INDONESIA'}</span>
          <span className="text-[#3f3f46]">•</span>
          <span className="text-[#4ade80] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse inline-block"></span>
            OPEN FOR PROJECTS
          </span>
        </div>
      </div>

      {/* Avatar Emblem with Purple FilmCraft Ring */}
      <div className="relative z-10 mb-6 group">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#9333ea]/30 p-1 border-2 border-[#a855f7] shadow-[0_0_40px_rgba(168,85,247,0.45)] backdrop-blur-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105 overflow-hidden">
          <img
            src={avatar}
            alt={profile.name}
            className="w-full h-full object-cover rounded-full"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Brand Title */}
      <div className="flex items-center gap-2 mb-6">
        <span className="px-2.5 py-0.5 rounded bg-[#9333ea]/20 border border-[#a855f7]/40 text-[#d8b4fe] font-mono text-xs font-bold tracking-widest uppercase">
          PROFIL
        </span>
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white font-mono uppercase">
          {profile.name}
        </h2>
      </div>

      {/* Massive Hero Headline */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] max-w-3xl drop-shadow-md">
        Game Developer, VR/AR & <span className="text-[#c084fc]">Software Engineer</span>.
      </h1>

      {/* Subtitle Description */}
      <p className="mt-6 max-w-2xl text-sm sm:text-base text-[#d4d4d8] leading-relaxed font-normal drop-shadow">
        {profile.summary || 'Pengembangan aplikasi permainan 3D/mobile, teknologi imersif (AR/VR/WebXR), arsitektur web & sistem desktop, serta integrasi hardware robotika & IoT.'}
      </p>

      {/* Primary CTAs */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`https://wa.me/${waPhone}?text=Halo%20${encodeURIComponent(profile.name)},%20saya%20tertarik%20bekerja%20sama`}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-6 rounded-lg bg-white text-black hover:bg-[#f4f4f5] transition-all font-bold text-sm tracking-wide flex items-center gap-2 shadow-[0_0_24px_rgba(255,255,255,0.2)] active:scale-95"
        >
          <MessageCircle className="w-4 h-4 text-black" />
          <span>Hubungi via WhatsApp ({profile.phone})</span>
        </a>
        <button
          type="button"
          onClick={onDownloadResume}
          className="min-h-[44px] px-6 rounded-lg bg-[#18181b]/80 backdrop-blur-md border border-[#27272a] text-[#e4e4e7] hover:bg-[#27272a] hover:text-white transition-all font-semibold text-sm flex items-center gap-2 active:scale-95 cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#c084fc]" />
          <span>Unduh Resume (CV)</span>
        </button>
      </div>

      {/* SOCIAL MEDIA LOGOS ONLY */}
      <div className="mt-6 flex items-center justify-center gap-3">
        {socials.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            title={`${link.name}: ${link.label}`}
            className="w-10 h-10 rounded-full bg-[#141418]/90 border border-[#27272a] hover:border-[#c084fc] hover:bg-[#1f1f26] text-[#a1a1aa] hover:text-white hover:scale-110 transition-all flex items-center justify-center shadow-md active:scale-95"
          >
            {link.name.toLowerCase().includes('github') ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            ) : link.name.toLowerCase().includes('instagram') ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            ) : link.name.toLowerCase().includes('linkedin') ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            ) : link.name.toLowerCase().includes('whatsapp') ? (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            ) : (
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            )}
          </a>
        ))}
      </div>

      {/* Quick Jump Nav */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-mono tracking-widest uppercase text-[#71717a]">
        <a className="hover:text-[#c084fc] transition-colors" href="#tentang">01 PROFIL</a>
        <span className="text-[#27272a]">/</span>
        <a className="hover:text-[#c084fc] transition-colors" href="#projek">02 PORTOFOLIO</a>
        <span className="text-[#27272a]">/</span>
        <a className="hover:text-[#c084fc] transition-colors" href="#pengalaman">03 PENGALAMAN</a>
        <span className="text-[#27272a]">/</span>
        <a className="hover:text-[#c084fc] transition-colors" href="#kemampuan">04 KEAHLIAN</a>
        <span className="text-[#27272a]">/</span>
        <a className="hover:text-[#c084fc] transition-colors" href="#pendidikan">05 PENDIDIKAN</a>
        <span className="text-[#27272a]">/</span>
        <a className="hover:text-[#c084fc] transition-colors text-[#c084fc] font-bold" href="#album">06 GALERI</a>
        <span className="text-[#27272a]">/</span>
        <a className="hover:text-[#c084fc] transition-colors" href="#kontak">07 KONTAK</a>
      </div>
    </section>
  );
};
