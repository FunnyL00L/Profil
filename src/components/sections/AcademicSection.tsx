import React from 'react';
import { ACADEMIC as DEFAULT_ACADEMIC } from '../../data/portfolioData';
import { AcademicCredential } from '../../types';
import { Award, GraduationCap, Users } from 'lucide-react';

interface AcademicSectionProps {
  academic?: AcademicCredential;
}

export const AcademicSection: React.FC<AcademicSectionProps> = ({ academic }) => {
  const info = academic?.degree ? academic : DEFAULT_ACADEMIC;

  return (
    <section className="flex flex-col gap-6" id="pendidikan">
      <div className="flex items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">PENDIDIKAN, ORGANISASI & SERTIFIKASI</span>
        </div>
        <span>CREDENTIALS</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Formal Education Column */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="p-6 rounded-xl bg-[#09090b]/90 border border-[#27272a] flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-[#a1a1aa] uppercase flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#c084fc]" />
                  Pendidikan Tinggi
                </span>
                <span className="px-2 py-0.5 rounded bg-[#4ade80]/15 border border-[#4ade80]/30 font-mono text-[10px] text-[#4ade80] font-bold">
                  {info.graduation}
                </span>
              </div>
              <h3 className="text-base font-bold text-white leading-snug">{info.degree}</h3>
              <p className="text-xs text-[#c084fc] font-mono mt-1">{info.institution}</p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#09090b]/90 border border-[#27272a] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-[#71717a] uppercase">Pendidikan Menengah</span>
              <p className="text-sm font-bold text-white mt-0.5">{info.highSchool?.name || 'SMA Taruna Mandara'}</p>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#18181b] border border-[#27272a] font-mono text-xs text-[#a1a1aa]">
              {info.highSchool?.graduation || 'Lulus 2019'}
            </span>
          </div>
        </div>

        {/* Organizations & Certifications Column */}
        <div className="md:col-span-7 flex flex-col gap-4">
          {/* Organizations */}
          {info.organizations && info.organizations.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#a1a1aa] uppercase flex items-center gap-1.5 tracking-wider">
                <Users className="w-3.5 h-3.5 text-[#c084fc]" />
                Pengalaman Organisasi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {info.organizations.map((org, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-[#09090b]/90 border border-[#27272a] flex flex-col gap-0.5">
                    <span className="text-xs font-bold text-white">{org.organization}</span>
                    <span className="text-[11px] text-[#c084fc] font-mono">{org.role}</span>
                    <span className="text-[10px] text-[#71717a] font-mono mt-1">{org.period}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {info.certifications && info.certifications.length > 0 && (
            <div className="space-y-2 mt-2">
              <span className="text-xs font-mono text-[#a1a1aa] uppercase flex items-center gap-1.5 tracking-wider">
                <Award className="w-3.5 h-3.5 text-[#4ade80]" />
                Sertifikasi & Penghargaan
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {info.certifications.map((cert, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#09090b]/90 border border-[#27272a] flex flex-col justify-between gap-1">
                    <div>
                      <span className="text-xs font-bold text-white block leading-tight">{cert.title}</span>
                      <span className="text-[10px] text-[#71717a] mt-0.5 block">{cert.issuer}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#4ade80] font-bold mt-1">{cert.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
