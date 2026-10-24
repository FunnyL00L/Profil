import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SectionInfo {
  id: string;
  label: string;
}

const SECTIONS: SectionInfo[] = [
  { id: 'bio', label: 'BIO' },
  { id: 'tentang', label: 'PROFIL' },
  { id: 'projek', label: 'PORTOFOLIO' },
  { id: 'pengalaman', label: 'PENGALAMAN' },
  { id: 'kemampuan', label: 'KEAHLIAN' },
  { id: 'pendidikan', label: 'PENDIDIKAN' },
  { id: 'album', label: 'GALERI' },
  { id: 'kontak', label: 'KONTAK' },
];

export const KineticCornerPathText: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0.18);
  const [displayPercent, setDisplayPercent] = useState<number>(18);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      setScrollProgress(progress);
      setDisplayPercent(Math.round(progress * 100));

      // Set scrolling state to true, then clear timeout
      setIsScrolling(true);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 400);

      // Determine active section index
      const scrollPosition = scrollY + window.innerHeight * 0.35;
      let newIdx = 0;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sec = SECTIONS[i];
        const el = document.getElementById(sec.id);
        if (el && scrollPosition >= el.offsetTop) {
          newIdx = i;
          break;
        }
      }
      setActiveIndex(newIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const currentSection = SECTIONS[activeIndex];
  const previousSection = activeIndex > 0 ? SECTIONS[activeIndex - 1] : null;
  const upcomingSections = SECTIONS.slice(activeIndex + 1, activeIndex + 4);

  const formattedPercent = String(displayPercent).padStart(3, '0') + '%';

  return (
    <div className="fixed inset-0 pointer-events-none z-30 select-none overflow-hidden">
      {/* HIGHLIGHTED TOP RIGHT TITLE STACK: Positioned safely at top-20 right-16 below fixed navbar */}
      <div className="absolute top-20 right-16 flex flex-col items-end text-right z-40 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {previousSection && (
            <motion.span
              key={`prev-${previousSection.id}`}
              initial={{ opacity: 0, y: 6, scale: 0.95, filter: 'blur(4px)' }}
              animate={{ opacity: 0.4, y: 0, scale: 0.8, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, scale: 0.65, filter: 'blur(6px)' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.25em] text-zinc-400 uppercase select-none origin-bottom-right"
            >
              {previousSection.label}
            </motion.span>
          )}

          <motion.h2
            key={`curr-${currentSection.id}`}
            initial={{ opacity: 0, scale: 0.8, y: 12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0.2, scale: 0.85, y: -6, filter: 'blur(4px)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-2xl sm:text-3xl font-black text-white tracking-widest drop-shadow-[0_0_20px_rgba(255,255,255,0.35)] uppercase select-none leading-tight"
          >
            {currentSection.label}
          </motion.h2>
        </AnimatePresence>
      </div>

      {/* LOWER RIGHT UPCOMING SECTIONS LIST (Clean & Subtle) */}
      <div className="absolute bottom-20 right-16 flex flex-col items-end gap-1 text-right pointer-events-none z-30">
        <span className="text-[9px] font-mono text-cyan-400/60 tracking-widest uppercase mb-0.5 font-semibold">
          NEXT
        </span>
        {upcomingSections.map((sec, idx) => (
          <motion.span
            key={`upcoming-${sec.id}`}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 0.35 - idx * 0.08, x: 0 }}
            className="font-mono text-[11px] font-bold text-zinc-400 tracking-widest uppercase"
          >
            {sec.label}
          </motion.span>
        ))}
      </div>

      {/* RIGHT EDGE TECHNICAL HUD SCROLLBAR & RULER */}
      <div className="absolute top-0 right-0 bottom-0 w-12 flex flex-col items-end justify-between py-16 pr-2 font-mono pointer-events-none z-40">
        {/* Top Section Tag */}
        <span className="text-[9px] text-[#c084fc] tracking-widest uppercase origin-bottom-right -rotate-90 translate-y-8 font-bold opacity-80">
          {currentSection.label}
        </span>

        {/* Dynamic Percentage Indicator Line & Readout */}
        <div
          className="absolute right-0 flex items-center gap-2 transition-all duration-150 ease-out z-50"
          style={{ top: `${Math.min(88, Math.max(12, scrollProgress * 100))}%` }}
        >
          {/* Cyan Glowing Accent Indicator Line */}
          <div className="w-8 h-[2px] bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse" />

          {/* Readout Badge */}
          <span className="text-[11px] font-bold font-mono text-cyan-300 tracking-wider bg-black/90 px-1.5 py-0.5 rounded border border-cyan-500/40 shadow-lg backdrop-blur-md">
            {formattedPercent}
          </span>
        </div>

        {/* Technical Ruler Tick Marks */}
        <div className="flex flex-col justify-between h-2/3 border-r border-[#27272a]/60 pr-1 py-4">
          {[...Array(12)].map((_, idx) => (
            <div
              key={idx}
              className={`h-[1px] bg-[#3f3f46]/70 transition-all ${
                idx % 3 === 0 ? 'w-3 bg-cyan-500/60' : 'w-1.5'
              }`}
            />
          ))}
        </div>

        {/* Bottom HUD System Tag */}
        <span className="text-[9px] text-[#71717a] tracking-widest uppercase origin-top-right -rotate-90 -translate-y-8 font-bold opacity-60">
          HUD SCROLL
        </span>
      </div>
    </div>
  );
};

