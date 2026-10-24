import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../../types';
import { GALLERY_ITEMS as DEFAULT_GALLERY } from '../../data/portfolioData';

interface GalleryLightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onNavigate: (item: GalleryItem) => void;
  galleryItems?: GalleryItem[];
}

export const GalleryLightboxModal: React.FC<GalleryLightboxModalProps> = ({
  item,
  onClose,
  onNavigate,
  galleryItems,
}) => {
  const list = galleryItems && galleryItems.length > 0 ? galleryItems : DEFAULT_GALLERY;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const currentIndex = list.findIndex((g) => g.id === item.id);
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentIndex - 1 + list.length) % list.length;
    onNavigate(list[prevIndex]);
  };
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentIndex + 1) % list.length;
    onNavigate(list[nextIndex]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 select-none">
      {/* Dark backdrop */}
      <div 
        className="fixed inset-0 bg-black/90 backdrop-blur-xl transition-opacity" 
        onClick={onClose} 
      />

      {/* Lightbox Container */}
      <div 
        className="relative z-10 w-full max-w-4xl max-h-[92vh] rounded-2xl bg-[#09090b] border border-[#3f3f46] shadow-[0_25px_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Control Bar */}
        <div className="p-4 bg-[#111115] border-b border-[#27272a] flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-[#c084fc] font-bold">ALBUM</span>
            <span className="text-[#3f3f46]">/</span>
            <span className="text-white font-semibold truncate max-w-xs">{item.title}</span>
            <span className="text-[#71717a] hidden sm:inline">({currentIndex >= 0 ? currentIndex + 1 : 1} dari {list.length})</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-7 h-7 rounded-lg bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-7 h-7 rounded-lg bg-[#18181b] hover:bg-[#27272a] text-[#a1a1aa] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-lg bg-[#1f1f23] hover:bg-white hover:text-black text-[#a1a1aa] flex items-center justify-center cursor-pointer transition-colors ml-2"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-Resolution Media Viewport */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[300px] sm:min-h-[440px] max-h-[58vh]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain max-h-[58vh]"
            referrerPolicy="no-referrer"
          />

          {/* Quick Nav Click Overlay Wings */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer opacity-70 hover:opacity-100"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer opacity-70 hover:opacity-100"
            aria-label="Selanjutnya"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bottom Metadata & Specs */}
        <div className="p-4 sm:p-5 bg-[#0e0e11] border-t border-[#27272a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[#9333ea]/20 border border-[#a855f7]/40 text-[#c084fc] font-mono text-[10px] font-bold uppercase">
                {item.category}
              </span>
              <span className="text-xs font-mono text-[#71717a]">{item.year}</span>
            </div>
            <p className="text-xs text-[#d4d4d8] leading-relaxed max-w-xl">
              {item.caption}
            </p>
          </div>

          {item.specs && (
            <div className="p-2.5 rounded-lg bg-[#141418] border border-[#27272a] text-[11px] font-mono text-[#a1a1aa] shrink-0 self-start sm:self-auto">
              <div className="text-[9px] text-[#71717a] uppercase mb-0.5">Spesifikasi Media</div>
              <div>{item.specs}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
