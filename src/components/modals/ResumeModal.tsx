import React from 'react';
import { X, Download, FileText } from 'lucide-react';
import { STATIC_FALLBACK_PORTFOLIO } from '../../data/portfolioData';
import { PortfolioData } from '../../data/supabaseData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolioData?: PortfolioData;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, portfolioData }) => {
  if (!isOpen) return null;
  const data = portfolioData && portfolioData.PROFILE_INFO.name ? portfolioData : STATIC_FALLBACK_PORTFOLIO;
  const profile = data.PROFILE_INFO;
  const experiences = data.EXPERIENCES;
  const academic = data.ACADEMIC;
  const stack = data.TECH_STACK_CATEGORIES;

  const handleDownload = () => {
    const content = `=====================================================
CURRICULUM VITAE - ${profile.name}
${profile.title}
=====================================================
Kontak: ${profile.phone} | ${profile.email}
Alamat: ${profile.address}
Lokasi: ${profile.location}

PROFIL PROFESIONAL:
${profile.summary}

-----------------------------------------------------
PENGALAMAN KERJA & INTERNSHIP:
-----------------------------------------------------
${experiences.map(e => `• ${e.role}
  Perusahaan: ${e.company} (${e.period})
  Lokasi: ${e.location} | Tipe: ${e.type}
  Deskripsi:
  ${e.description}
  Teknologi: ${e.tags.join(', ')}
`).join('\n')}

-----------------------------------------------------
KEAHLIAN TEKNIS (TECH STACK):
-----------------------------------------------------
${stack.map(cat => `[${cat.title}]
${cat.skills.map(s => `  - ${s.name} (${s.level}%): ${s.description}`).join('\n')}
`).join('\n')}

-----------------------------------------------------
PENDIDIKAN:
-----------------------------------------------------
• ${academic.degree}
  ${academic.institution} (${academic.graduation})
• ${academic.highSchool?.name || 'SMA Taruna Mandara'} (${academic.highSchool?.graduation || 'Lulus 2019'})

-----------------------------------------------------
PENGALAMAN ORGANISASI:
-----------------------------------------------------
${academic.organizations ? academic.organizations.map(o => `• ${o.role} - ${o.organization} (${o.period})`).join('\n') : ''}

-----------------------------------------------------
SERTIFIKASI:
-----------------------------------------------------
${academic.certifications ? academic.certifications.map(c => `• ${c.title} (${c.year}) - Penerbit: ${c.issuer}`).join('\n') : ''}
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CV_${profile.name.replace(/\s+/g, '_')}_2026.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <div 
        className="relative z-10 w-full max-w-xl rounded-2xl bg-[#0e0e11] border border-[#3f3f46] shadow-[0_25px_70px_rgba(0,0,0,0.9)] p-6 sm:p-8 flex flex-col gap-5 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-[#27272a] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#9333ea]/20 border border-[#a855f7]/40 flex items-center justify-center text-[#c084fc]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono uppercase">Curriculum Vitae</h3>
              <p className="text-xs text-[#a1a1aa] font-mono">{profile.name} · 2026 Edition</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#141418] border border-[#27272a] space-y-1">
            <span className="text-[#c084fc] font-bold">PROFIL RINGKAS</span>
            <p className="text-[#d4d4d8] leading-relaxed">
              {profile.summary}
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[#a1a1aa] uppercase tracking-wider">Pengalaman Kerja</span>
            {experiences.map(e => (
              <div key={e.id} className="p-3 rounded-lg bg-[#121215] border border-[#27272a] space-y-1">
                <div className="flex justify-between text-white font-bold">
                  <span>{e.role}</span>
                  <span className="text-[#c084fc]">{e.period}</span>
                </div>
                <div className="text-[#71717a]">{e.company} • {e.location}</div>
                <p className="text-[11px] text-[#a1a1aa] mt-1">{e.description}</p>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#141418] border border-[#27272a] space-y-1">
            <span className="text-[#4ade80] font-bold">PENDIDIKAN</span>
            <div className="text-white font-bold">{academic.degree}</div>
            <div className="text-[#a1a1aa]">{academic.institution} · {academic.graduation}</div>
            {academic.highSchool && (
              <div className="text-[#71717a] text-[11px] mt-1">Sekolah Menengah: {academic.highSchool.name} ({academic.highSchool.graduation})</div>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-[#141418] border border-[#27272a] space-y-1">
            <span className="text-[#74d1ff] font-bold">SERTIFIKASI & ORGANISASI</span>
            <div className="text-[#a1a1aa] space-y-0.5 mt-1">
              {academic.certifications && academic.certifications.map((c, i) => (
                <div key={i}>• {c.title} ({c.year}) - {c.issuer}</div>
              ))}
              {academic.organizations && academic.organizations.map((o, i) => (
                <div key={i} className="text-[#71717a]">• {o.role} - {o.organization} ({o.period})</div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#27272a] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#c084fc] hover:bg-[#d8b4fe] text-black font-bold text-xs uppercase font-mono tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_16px_rgba(192,132,252,0.4)]"
          >
            <Download className="w-4 h-4" />
            <span>Unduh CV Lengkap (.TXT)</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#18181b] border border-[#27272a] text-[#a1a1aa] hover:text-white font-mono text-xs uppercase cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
