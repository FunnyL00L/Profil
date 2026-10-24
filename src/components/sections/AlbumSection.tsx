import React, { useState, useMemo } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS as DEFAULT_GALLERY } from '../../data/portfolioData';
import { GalleryItem } from '../../types';

interface AlbumSectionProps {
  onSelectGalleryItem: (item: GalleryItem) => void;
  galleryItems?: GalleryItem[];
}

const CATEGORIES = ['All', 'VR/AR & 3D', 'IoT & Hardware', 'Web & Systems', 'Interactive AI'] as const;

export const AlbumSection: React.FC<AlbumSectionProps> = ({ onSelectGalleryItem, galleryItems }) => {
  const list = galleryItems && galleryItems.length > 0 ? galleryItems : DEFAULT_GALLERY;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return list;
    return list.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, list]);

  return (
    <section className="flex flex-col gap-6 pt-4" id="album">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#27272a] pb-3 text-[11px] font-mono tracking-widest text-[#71717a] uppercase gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[#f4f4f5] font-bold">GALERI & ARTEFAK DOKUMENTASI</span>
        </div>
        <div className="flex items-center gap-2 text-[#a1a1aa]">
          <span>{filteredItems.length} ARTIFACTS</span>
          <span>•</span>
          <span className="text-[#c084fc]">INSPECT VIEW</span>
        </div>
      </div>

      {/* Intro & Filter Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="text-sm text-[#a1a1aa] max-w-xl leading-relaxed">
          Dokumentasi visual purwarupa perangkat keras, simulasi spasial WebXR/VR, mekanik game 3D Unity, dan sistem server mandiri.
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0e0e11] border border-[#27272a]">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#c084fc] text-black font-bold shadow-[0_0_12px_rgba(192,132,252,0.35)]'
                    : 'text-[#a1a1aa] hover:text-white hover:bg-[#18181b]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectGalleryItem(item)}
            className="group relative rounded-xl bg-[#09090b]/90 border border-[#27272a] hover:border-[#a855f7]/60 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(168,85,247,0.15)]"
          >
            {/* Visual Media Container */}
            <div className="relative w-full h-52 bg-[#121215] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="w-10 h-10 rounded-full bg-black/70 backdrop-blur-md border border-[#a855f7]/60 flex items-center justify-center text-white shadow-lg">
                  <Maximize2 className="w-4 h-4 text-[#c084fc]" />
                </div>
              </div>

              {/* Top Badges */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-[#3f3f46] text-[#c084fc] font-bold uppercase">
                  {item.category}
                </span>
                <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-[#3f3f46] text-[#a1a1aa] font-medium">
                  {item.year}
                </span>
              </div>
            </div>

            {/* Caption & Specs */}
            <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between bg-gradient-to-b from-[#09090b] to-[#0e0e11]">
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-[#c084fc] transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-[#a1a1aa] mt-1 line-clamp-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>

              {item.specs && (
                <div className="pt-2 mt-2 border-t border-[#1f1f23] text-[10px] font-mono text-[#71717a] flex items-center justify-between">
                  <span className="truncate">{item.specs}</span>
                  <span className="text-[#c084fc] shrink-0 font-bold ml-2">INSPECT ↗</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
