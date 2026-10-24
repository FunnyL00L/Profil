import React, { useState, useEffect } from 'react';
import { SpatialBackground } from './components/ui/SpatialBackground';
import { Header } from './components/layout/Header';
import { FloatingVerticalNav } from './components/layout/FloatingVerticalNav';
import { HeroSection } from './components/sections/HeroSection';
import { OverviewSection } from './components/sections/OverviewSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { StackSection } from './components/sections/StackSection';
import { AcademicSection } from './components/sections/AcademicSection';
import { AlbumSection } from './components/sections/AlbumSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { ChatModal } from './components/modals/ChatModal';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { GalleryLightboxModal } from './components/modals/GalleryLightboxModal';
import { ResumeModal } from './components/modals/ResumeModal';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { KineticCornerPathText } from './components/ui/KineticCornerPathText';
import { Project, GalleryItem } from './types';
import { usePortfolioData } from './data/portfolioData';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isHeroMorphed, setIsHeroMorphed] = useState(false);

  // Hook Supabase Data
  const portfolioData = usePortfolioData();

  useEffect(() => {
    // Scroll Morph Observer for Hero & Overview
    const handleScroll = () => {
      const sentinel = document.getElementById('overview-sentinel');
      if (sentinel) {
        const rect = sentinel.getBoundingClientRect();
        if (rect.top <= 140) {
          setIsHeroMorphed(true);
        } else {
          setIsHeroMorphed(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-[#e4e2e4] antialiased relative flex flex-col selection:bg-purple-600 selection:text-white overflow-x-hidden">
      {/* Fullscreen Loading Overlay during Supabase fetch */}
      {portfolioData.loading && (
        <LoadingScreen 
          progress={portfolioData.progress}
          statusText={portfolioData.statusText}
          onRetry={portfolioData.refetch}
        />
      )}

      {/* Immersive Spatial Background with ambient purple/cyan mesh */}
      <SpatialBackground />

      {/* Fixed Header with Monogram, Status, and Single Top-Right Launch Chat */}
      <Header 
        onOpenChat={() => setIsChatOpen((prev) => !prev)}
        isChatOpen={isChatOpen}
        profileInfo={portfolioData.PROFILE_INFO}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative w-full pt-16 pb-28 px-4 sm:px-8 bg-transparent">
        <div className="flex flex-col w-full max-w-4xl mx-auto space-y-16">
          
          {/* HERO + OVERVIEW MORPH WRAPPER */}
          <div 
            id="hero-overview-wrapper"
            className={`hero-morph-fade flex flex-col space-y-16 relative ${
              isHeroMorphed ? 'hero-morph-hidden' : ''
            }`}
          >
            {/* Hero Section */}
            <HeroSection 
              onDownloadResume={() => setIsResumeOpen(true)}
              heroBg={portfolioData.HERO_BG_IMAGE}
              avatarImg={portfolioData.AVATAR_IMAGE}
              profileInfo={portfolioData.PROFILE_INFO}
              socialLinks={portfolioData.SOCIAL_LINKS}
            />

            {/* 01 / Overview & About Section */}
            <OverviewSection profileInfo={portfolioData.PROFILE_INFO} />
          </div>

          {/* SCROLL SENTINEL FOR MORPH TRIGGER */}
          <div id="overview-sentinel" className="w-full h-1 pointer-events-none opacity-0" />

          {/* 02 / Projects Case Studies */}
          <ProjectsSection 
            projects={portfolioData.PROJECTS}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          {/* 03 / Experience & Career Timeline */}
          <ExperienceSection experiences={portfolioData.EXPERIENCES} />

          {/* 04 / Tech Stack & Capabilities Tier System */}
          <StackSection stackCategories={portfolioData.TECH_STACK_CATEGORIES} />

          {/* 05 / Academic & Leadership */}
          <AcademicSection academic={portfolioData.ACADEMIC} />

          {/* DEDICATED ALBUM & GALERI SECTION (Diletakkan di bawah sebelum Kontak) */}
          <AlbumSection 
            galleryItems={portfolioData.GALLERY_ITEMS}
            onSelectGalleryItem={(item) => setSelectedGalleryItem(item)}
          />

          {/* 06 / Network & Contact */}
          <ContactSection 
            profileInfo={portfolioData.PROFILE_INFO}
            socialLinks={portfolioData.SOCIAL_LINKS}
          />

          {/* Footer */}
          <Footer profileInfo={portfolioData.PROFILE_INFO} />
        </div>
      </main>

      {/* Kinetic Corner Path Text (HIGHLIGHTS / Active Section) + Technical Scrollbar 018% */}
      <KineticCornerPathText />

      {/* Floating Vertical Text Nav (Single Rolling Calendar-Flip Ticker Indicator) */}
      <FloatingVerticalNav />

      {/* Interactive Modals */}
      <ChatModal 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        profileInfo={portfolioData.PROFILE_INFO}
      />

      <ProjectDetailModal 
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        profileInfo={portfolioData.PROFILE_INFO}
      />

      <GalleryLightboxModal 
        item={selectedGalleryItem}
        galleryItems={portfolioData.GALLERY_ITEMS}
        onClose={() => setSelectedGalleryItem(null)}
        onNavigate={(item) => setSelectedGalleryItem(item)}
      />

      <ResumeModal 
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        portfolioData={portfolioData}
      />
    </div>
  );
}
