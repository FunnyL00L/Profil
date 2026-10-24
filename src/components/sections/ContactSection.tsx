import React, { useState } from 'react';
import { CheckCircle2, Copy, MapPin, Phone, Mail, Github, Instagram, Linkedin, Twitter, MessageCircle, Globe } from 'lucide-react';
import { ProfileInfo, SocialLink, DEFAULT_PROFILE_INFO, EMPTY_PORTFOLIO } from '../../data/supabaseData';

interface ContactSectionProps {
  profileInfo?: ProfileInfo;
  socialLinks?: SocialLink[];
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profileInfo, socialLinks }) => {
  const profile = profileInfo?.name ? profileInfo : DEFAULT_PROFILE_INFO;
  const socials = socialLinks && socialLinks.length > 0 ? socialLinks : EMPTY_PORTFOLIO.SOCIAL_LINKS;
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const cleanPhone = profile.phone.replace(/[^0-9]/g, '');
  const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.substring(1) : cleanPhone;

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    } catch {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    }
  };

  const getSocialIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('github')) return <Github className="w-4 h-4 text-[#c084fc]" />;
    if (lower.includes('instagram')) return <Instagram className="w-4 h-4 text-[#f472b6]" />;
    if (lower.includes('linkedin')) return <Linkedin className="w-4 h-4 text-[#60a5fa]" />;
    if (lower.includes('twitter') || lower.includes('x')) return <Twitter className="w-4 h-4 text-[#38bdf8]" />;
    if (lower.includes('whatsapp') || lower.includes('wa')) return <MessageCircle className="w-4 h-4 text-[#4ade80]" />;
    return <Globe className="w-4 h-4 text-[#a855f7]" />;
  };

  return (
    <section className="flex flex-col gap-6" id="kontak">
      <div className="flex items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">JARINGAN & KONTAK RESMI</span>
        </div>
        <span className="text-[#4ade80] flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse"></span>
          DIRECT RESPONSE
        </span>
      </div>

      {/* Direct Contact & Address Card (Fetched 100% from Supabase) */}
      <div className="p-5 sm:p-6 rounded-xl bg-[#0e0e11] border border-[#27272a] grid grid-cols-1 sm:grid-cols-3 gap-4 shadow-lg shadow-purple-950/10">
        {/* Location & Address */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center text-[#c084fc] shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-[#71717a] uppercase block">Lokasi & Alamat</span>
            <p className="text-xs text-white font-medium mt-0.5 leading-relaxed">{profile.address || profile.location}</p>
          </div>
        </div>

        {/* WhatsApp & Phone */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center text-[#4ade80] shrink-0">
            <Phone className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-mono text-[#71717a] uppercase block">Telepon / WhatsApp</span>
            <a
              href={`https://wa.me/${waPhone}?text=Halo%20${encodeURIComponent(profile.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white font-mono hover:text-[#4ade80] transition-colors block mt-0.5"
            >
              {profile.formattedPhone || profile.phone}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(profile.phone, 'phone')}
              className="text-[10px] font-mono text-[#71717a] hover:text-[#c084fc] flex items-center gap-1 mt-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>Salin Nomor</span>
            </button>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#18181b] border border-[#27272a] flex items-center justify-center text-[#74d1ff] shrink-0">
            <Mail className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-mono text-[#71717a] uppercase block">Surel Resmi</span>
            <a
              href={`mailto:${profile.email}`}
              className="text-xs text-white font-mono hover:text-[#74d1ff] transition-colors block mt-0.5 truncate"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(profile.email, 'email')}
              className="text-[10px] font-mono text-[#71717a] hover:text-[#c084fc] flex items-center gap-1 mt-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>Salin Email</span>
            </button>
          </div>
        </div>
      </div>

      {/* Social Network Tiles (Fetched 100% from Supabase social_links table) */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {socials.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-[#09090b]/90 border border-[#27272a] hover:border-[#a855f7]/60 hover:bg-[#18181b] transition-all flex flex-col items-center justify-center gap-2 text-center group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#18181b] border border-[#27272a] flex items-center justify-center group-hover:border-[#c084fc] group-hover:scale-110 transition-all">
              {getSocialIcon(link.name)}
            </div>
            <span className="text-xs font-bold font-mono text-white group-hover:text-[#c084fc] transition-colors">
              {link.name}
            </span>
            <span className="text-[10px] font-mono text-[#71717a] truncate max-w-full">
              {link.label}
            </span>
          </a>
        ))}
      </div>

      {/* Copy Feedback Alert */}
      {copiedType && (
        <div className="rounded-lg bg-[#18181b]/95 border border-[#a855f7]/60 text-[#c084fc] px-4 py-2 flex items-center justify-center gap-2 text-xs font-mono tracking-wider shadow-lg animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-[#c084fc]" />
          <span>
            {copiedType === 'phone' ? `Nomor telepon ${profile.phone}` : `Email ${profile.email}`} disalin ke clipboard!
          </span>
        </div>
      )}
    </section>
  );
};
