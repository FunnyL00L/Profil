import { useEffect, useState, useCallback } from 'react';
import { loadPortfolioData, supabase, EMPTY_PORTFOLIO, DEFAULT_HERO_BG, DEFAULT_AVATAR, DEFAULT_PROFILE_INFO } from './supabaseData';
import type { PortfolioData } from './supabaseData';
import { Project, GalleryItem, Experience, StackCategory, AcademicCredential } from '../types';

export type { PortfolioData };
export { supabase };

// ---------- EMPTY DEFAULT EXPORTS FOR COMPONENT SIGNATURE COMPATIBILITY ----------
export const DEFAULT_HERO_BG_IMAGE = DEFAULT_HERO_BG;
export const DEFAULT_AVATAR_IMAGE = DEFAULT_AVATAR;

export const HERO_BG_IMAGE = DEFAULT_HERO_BG_IMAGE;
export const AVATAR_IMAGE = DEFAULT_AVATAR_IMAGE;

export const PROFILE_INFO = DEFAULT_PROFILE_INFO;

export const PROJECTS: Project[] = [];
export const GALLERY_ITEMS: GalleryItem[] = [];
export const EXPERIENCES: Experience[] = [];
export const TECH_STACK_CATEGORIES: StackCategory[] = [];
export const ACADEMIC: AcademicCredential = EMPTY_PORTFOLIO.ACADEMIC;
export const SOCIAL_LINKS = EMPTY_PORTFOLIO.SOCIAL_LINKS;

export const STATIC_FALLBACK_PORTFOLIO: PortfolioData = EMPTY_PORTFOLIO;

// Cache promise for Supabase data fetching
let cache: Promise<PortfolioData> | null = null;

export function getPortfolioData(
  force = false,
  onProgress?: (percent: number, statusText: string) => void
): Promise<PortfolioData> {
  if (force || !cache) {
    cache = loadPortfolioData(onProgress).catch((e) => {
      console.warn('[portfolioData] Gagal memuat data dari Supabase:', e);
      cache = null; // reset to allow retry
      return EMPTY_PORTFOLIO;
    });
  }
  return cache;
}

export interface UsePortfolioDataResult extends PortfolioData {
  loading: boolean;
  progress: number;
  statusText: string;
  refetch: () => void;
}

export function usePortfolioData(): UsePortfolioDataResult {
  const [data, setData] = useState<PortfolioData>(EMPTY_PORTFOLIO);
  const [loading, setLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Memuat sistem data...');

  const fetchData = useCallback((force = false) => {
    setLoading(true);
    setProgress(1);
    setStatusText('Inisialisasi sistem...');

    const startTime = Date.now();
    const duration = 900; // ~0.9 seconds total

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(99, Math.max(1, Math.round((elapsed / duration) * 100)));
      setProgress(pct);

      if (pct < 30) {
        setStatusText('Memuat profil & sistem...');
      } else if (pct < 75) {
        setStatusText('Menyinkronkan data portofolio...');
      } else {
        setStatusText('Menyiapkan tampilan...');
      }
    }, 25);

    getPortfolioData(force).then((fetchedData) => {
      clearInterval(progressTimer);
      setProgress(100);
      setStatusText('Selesai!');
      setTimeout(() => {
        setData(fetchedData);
        setLoading(false);
      }, 150);
    }).catch(() => {
      clearInterval(progressTimer);
      setProgress(100);
      setStatusText('Proses selesai');
      setTimeout(() => {
        setLoading(false);
      }, 150);
    });
  }, []);

  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  return {
    ...data,
    loading,
    progress,
    statusText,
    refetch: () => fetchData(true),
  };
}

