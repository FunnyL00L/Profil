import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Compass } from 'lucide-react';

interface NavSection {
  id: string;
  num: string;
  shortLabel: string;
}

const NAV_ITEMS: NavSection[] = [
  { id: 'bio', num: '01', shortLabel: 'Bio' },
  { id: 'tentang', num: '01', shortLabel: 'Profil' },
  { id: 'projek', num: '02', shortLabel: 'Porto' },
  { id: 'pengalaman', num: '03', shortLabel: 'Karir' },
  { id: 'kemampuan', num: '04', shortLabel: 'Stack' },
  { id: 'pendidikan', num: '05', shortLabel: 'Edu' },
  { id: 'album', num: '06', shortLabel: 'Galeri' },
  { id: 'kontak', num: '07', shortLabel: 'Kontak' },
];

export const FloatingVerticalNav: React.FC = () => {
  const [activeItem, setActiveItem] = useState<NavSection>(NAV_ITEMS[0]);
  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [hasMounted, setHasMounted] = useState<boolean>(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasMounted(true);
    }, 200);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(100, Math.max(0, Math.round((currentScrollY / maxScroll) * 100)));
      setScrollPercent(pct);

      if (Math.abs(currentScrollY - lastScrollY.current) > 3) {
        setScrollDirection(currentScrollY > lastScrollY.current ? 'down' : 'up');
        lastScrollY.current = currentScrollY;
      }

      const scrollPosition = currentScrollY + 280;

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveItem((prev) => (prev.id !== item.id ? item : prev));
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Jump to next section
  const handleScrollToNext = () => {
    const currentIndex = NAV_ITEMS.findIndex((n) => n.id === activeItem.id);
    const nextIndex = (currentIndex + 1) % NAV_ITEMS.length;
    const nextItem = NAV_ITEMS[nextIndex];
    const el = document.getElementById(nextItem.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const formattedPercent = String(scrollPercent).padStart(3, '0') + '%';

  return (
    <nav
      aria-label="Current section indicator"
      className={`fixed bottom-6 right-4 sm:right-8 z-40 flex items-center gap-2 pointer-events-auto select-none transition-all duration-500 ease-out ${
        hasMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Technical HUD Scroll Percentage Badge (e.g. 018%) */}
      <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/80 border border-purple-500/20 backdrop-blur-xl text-[10px] font-mono text-purple-300/80 shadow-md">
        <Compass className="w-3 h-3 text-cyan-400 animate-spin-slow" />
        <span className="font-bold tracking-widest text-cyan-300">{formattedPercent}</span>
      </div>

      {/* Kinetic Character-Split Calendar Rolling Pill Container */}
      <div 
        onClick={handleScrollToNext}
        title="Klik untuk navigasi ke bagian berikutnya"
        className="group relative cursor-pointer flex items-center h-10 px-3.5 rounded-full bg-black/90 backdrop-blur-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.85)] hover:border-[#c084fc]/70 hover:shadow-[0_0_28px_rgba(192,132,252,0.35)] transition-all duration-300 active:scale-95"
      >
        {/* Glowing Indicator Pulsing Dot */}
        <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc] shadow-[0_0_8px_#c084fc] mr-2 animate-pulse" />

        {/* Character-Splitting Kinetic Typography Container */}
        <div className="relative h-6 overflow-hidden flex items-center min-w-[56px] justify-start">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={activeItem.id}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={{
                initial: {},
                animate: {
                  transition: {
                    staggerChildren: 0.035,
                    staggerDirection: scrollDirection === 'down' ? 1 : -1,
                  },
                },
                exit: {
                  transition: {
                    staggerChildren: 0.02,
                    staggerDirection: scrollDirection === 'down' ? 1 : -1,
                  },
                },
              }}
              className="flex items-center font-mono text-xs font-bold tracking-wider text-white uppercase"
            >
              {activeItem.shortLabel.split('').map((char, index) => (
                <motion.span
                  key={`${activeItem.id}-${index}-${char}`}
                  variants={{
                    initial: {
                      y: scrollDirection === 'down' ? 18 : -18,
                      opacity: 0,
                      rotateX: scrollDirection === 'down' ? -60 : 60,
                      filter: 'blur(2px)',
                    },
                    animate: {
                      y: 0,
                      opacity: 1,
                      rotateX: 0,
                      filter: 'blur(0px)',
                    },
                    exit: {
                      y: scrollDirection === 'down' ? -18 : 18,
                      opacity: 0,
                      rotateX: scrollDirection === 'down' ? 60 : -60,
                      filter: 'blur(2px)',
                    },
                  }}
                  transition={{
                    duration: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block origin-center drop-shadow-sm"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Arrow Indicator */}
        <div className="ml-1 text-[#71717a] group-hover:text-[#c084fc] transition-colors">
          <ChevronDown className="w-3.5 h-3.5 transform group-hover:translate-y-0.5 transition-transform" />
        </div>
      </div>
    </nav>
  );
};
