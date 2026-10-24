import React, { useState } from 'react';
import { X, MessageCircle, Mail, Copy, CheckCircle2, ArrowRight } from 'lucide-react';
import { ProfileInfo, DEFAULT_PROFILE_INFO } from '../../data/supabaseData';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileInfo?: ProfileInfo;
}

interface TemplateOption {
  id: string;
  label: string;
  subject: string;
  text: string;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, profileInfo }) => {
  const profile = profileInfo?.name ? profileInfo : DEFAULT_PROFILE_INFO;
  const cleanPhone = profile.phone.replace(/[^0-9]/g, '');
  const waPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.substring(1) : cleanPhone;

  const TEMPLATES: TemplateOption[] = [
    {
      id: 'gamedev-xr',
      label: '🎮 Projek Game Dev, VR & AR',
      subject: `Inquiry Projek Game 3D / VR / AR - ${profile.name}`,
      text: `Halo ${profile.name}, saya melihat portofolio Anda dan tertarik mendiskusikan pengembangan aplikasi permainan / teknologi imersif (Unity 3D / WebXR / Meta Quest). Kapan waktu yang tepat untuk berdiskusi?`
    },
    {
      id: 'iot-hardware',
      label: '⚡ Solusi IoT & Hardware Integration',
      subject: `Diskusi Proyek IoT & Robotika - ${profile.name}`,
      text: `Halo ${profile.name}, tim kami membutuhkan integrasi hardware-software (mikrokontroler ESP32, sensor NFC, pengontrol servo, atau gateway REST API). Bisakah kita menjadwalkan konsultasi teknis?`
    },
    {
      id: 'web-desktop',
      label: '💻 Aplikasi Web & Desktop',
      subject: `Kebutuhan Software Web / Desktop - ${profile.name}`,
      text: `Halo ${profile.name}, saya berminat membuat aplikasi web modern / desktop executable (Next.js / Electron / Vite). Mohon info ketersediaan Anda untuk mendiskusikan spesifikasi teknis.`
    },
    {
      id: 'career-it',
      label: '💼 Tawaran Karir / IT Support',
      subject: `Peluang Kerja / Kontrak - ${profile.name}`,
      text: `Halo ${profile.name}, kami tertarik dengan rekam jejak Anda di bidang Software Engineering & IT Support dan ingin menawarkan peluang kerja sama / proyek di instansi kami.`
    },
    {
      id: 'ai-workshop',
      label: '🎙️ Modul / Workshop Edukasi AI',
      subject: `Undangan Workshop / Pemateri AI - ${profile.name}`,
      text: `Halo ${profile.name}, kami ingin mengundang Anda untuk memberikan pelatihan atau workshop mengenai implementasi AI praktis / teknologi interaktif untuk tim kami.`
    }
  ];

  const [selectedChannel, setSelectedChannel] = useState<'wa' | 'email'>('wa');
  const [activeTemplateId, setActiveTemplateId] = useState<string>('gamedev-xr');
  const [messageText, setMessageText] = useState<string>(TEMPLATES[0].text);
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentTemplate = TEMPLATES.find((t) => t.id === activeTemplateId) || TEMPLATES[0];

  const handleSelectTemplate = (tpl: TemplateOption) => {
    setActiveTemplateId(tpl.id);
    setMessageText(tpl.text);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getWhatsAppUrl = () => {
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(messageText)}`;
  };

  const getEmailUrl = () => {
    const subject = encodeURIComponent(currentTemplate.subject);
    const body = encodeURIComponent(messageText);
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex justify-end items-start pt-16 sm:pt-16 pr-3 sm:pr-8">
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
        onClick={onClose}
      />

      {/* Glassmorphic Chat Box Container (Top Right Anchored) */}
      <div 
        className="relative pointer-events-auto w-full max-w-sm sm:max-w-md rounded-2xl bg-[#0e0e11]/95 border border-[#3f3f46]/80 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 mt-2 mr-1 sm:mr-0 max-h-[85vh]"
        role="dialog"
        aria-labelledby="chat-heading"
      >
        {/* Header */}
        <div className="p-4 bg-[#141418] border-b border-[#27272a] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-[#9333ea]/30 border border-[#c084fc] flex items-center justify-center font-bold text-white text-xs">
                {profile.name ? profile.name.charAt(0) : 'G'}
              </div>
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#4ade80] border-2 border-black" />
            </div>
            <div>
              <h3 id="chat-heading" className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Hubungi {profile.name}
              </h3>
              <p className="text-[10px] text-[#4ade80] font-mono flex items-center gap-1">
                <span>•</span> WhatsApp {profile.phone} / Surel
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-[#1f1f23] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Tutup Dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Channel Selection Toggle (WhatsApp vs Email) */}
        <div className="p-3 bg-[#111115] border-b border-[#27272a]">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0a0a0c] border border-[#27272a]">
            <button
              type="button"
              onClick={() => setSelectedChannel('wa')}
              className={`py-2 px-3 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                selectedChannel === 'wa'
                  ? 'bg-[#22c55e]/20 border border-[#22c55e]/50 text-[#4ade80] shadow-[0_0_12px_rgba(34,197,94,0.2)]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <MessageCircle className="w-4 h-4 text-[#22c55e]" />
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedChannel('email')}
              className={`py-2 px-3 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                selectedChannel === 'email'
                  ? 'bg-[#c084fc]/20 border border-[#c084fc]/50 text-[#c084fc] shadow-[0_0_12px_rgba(192,132,252,0.2)]'
                  : 'text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Mail className="w-4 h-4 text-[#c084fc]" />
              <span>Surel (Email)</span>
            </button>
          </div>
        </div>

        {/* Communication Starter Templates */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3 max-h-[340px]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#71717a] block mb-2">
              Pilih Template Awal Komunikasi:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {TEMPLATES.map((tpl) => {
                const isActive = activeTemplateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSelectTemplate(tpl)}
                    className={`text-left p-2 rounded-lg border text-[11px] font-mono transition-all cursor-pointer truncate ${
                      isActive
                        ? 'bg-[#1e1e26] border-[#c084fc] text-white shadow-[0_0_12px_rgba(192,132,252,0.25)] font-bold'
                        : 'bg-[#141418] border-[#27272a] text-[#a1a1aa] hover:text-white hover:border-[#3f3f46]'
                    }`}
                  >
                    {tpl.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editable Template Textarea */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#71717a]">
              <span>Pesan Siap Kirim (Dapat Diedit):</span>
              <button
                type="button"
                onClick={handleCopy}
                className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-[#4ade80]" />
                    <span className="text-[#4ade80]">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Salin Teks</span>
                  </>
                )}
              </button>
            </div>

            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="w-full bg-[#141418] border border-[#27272a] focus:border-[#c084fc] rounded-xl p-3 text-xs text-[#e4e4e7] placeholder-[#71717a] outline-none transition-all resize-none leading-relaxed font-sans"
            />
          </div>
        </div>

        {/* Direct Action Dispatch Bar */}
        <div className="p-3.5 bg-[#121216] border-t border-[#27272a]">
          {selectedChannel === 'wa' ? (
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(34,197,94,0.35)] active:scale-98"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Buka WhatsApp ({profile.phone})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <a
              href={getEmailUrl()}
              className="w-full py-2.5 rounded-xl bg-[#c084fc] hover:bg-[#d8b4fe] text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(192,132,252,0.35)] active:scale-98"
            >
              <Mail className="w-4 h-4" />
              <span>Kirim ke {profile.email}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
