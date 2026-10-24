import { createClient } from '@supabase/supabase-js';
import { Project, GalleryItem, Experience, StackCategory, AcademicCredential } from '../types';

let rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? 'https://jjsnlzlujwnnlkdyzvpw.supabase.co';
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? 'sb_publishable_1elJHz6VIpOItpZOCqbpFA_rNvRX2l4';

// Clean base URL if trailing /rest/v1/ was provided
if (rawUrl && rawUrl.endsWith('/rest/v1/')) {
  rawUrl = rawUrl.replace(/\/rest\/v1\/?$/, '');
} else if (rawUrl && rawUrl.endsWith('/rest/v1')) {
  rawUrl = rawUrl.replace(/\/rest\/v1$/, '');
}

export const supabase = rawUrl && key ? createClient(rawUrl, key) : null;

export interface ProfileInfo {
  name: string;
  title: string;
  phone: string;
  formattedPhone: string;
  email: string;
  location: string;
  address: string;
  summary: string;
}

export interface SocialLink {
  name: string;
  label: string;
  href: string;
}

export interface PortfolioData {
  HERO_BG_IMAGE: string;
  AVATAR_IMAGE: string;
  PROFILE_INFO: ProfileInfo;
  PROJECTS: Project[];
  GALLERY_ITEMS: GalleryItem[];
  EXPERIENCES: Experience[];
  TECH_STACK_CATEGORIES: StackCategory[];
  ACADEMIC: AcademicCredential;
  SOCIAL_LINKS: SocialLink[];
}

export const DEFAULT_PROFILE_INFO: ProfileInfo = {
  name: 'GEDE BRAMANDA',
  title: 'IT Support, Software Engineer & Game Developer',
  phone: '087747350030',
  formattedPhone: '+62 877-4735-0030',
  email: 'gedebramanda155@gmail.com',
  location: 'Bali, Indonesia',
  address: 'Jalan Gempol Gang Masula Masuli 106 Banyuning, Buleleng, Bali',
  summary: 'Profesional IT dengan pengalaman luas di berbagai bidang, termasuk pemrograman web, mobile, kecerdasan buatan (AI), dan animasi. Memiliki keahlian mendalam pada pengembangan aplikasi permainan mobile, teknologi imersif (AR/VR/WebXR), dan rekayasa perangkat lunak. Menaruh minat yang kuat dan memiliki rekam jejak dalam pengembangan mekanik untuk pemrograman robotika, Internet of Things (IoT), serta integrasi hardware-software yang kompleks.'
};

export const DEFAULT_HERO_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVbXR0mSZ3g43M4O1rYZJJXZaHxtggfdlHsdyLbMltSY2kCxlI4iSk0Xh5Oi11VeAeKlhmEf8dHx4zepFYMs3C8mYxmD7QwQOxsePPg0VmPc-zcyX2IbvR3AFHRrM_uP7dFrXwcnHDLPijPOGax0c5SSyTv7hk3YgKcdxyH749C-JPLYw3xTOkj7Po--LOofTBfcBN2iN87QyulL8-rYWkSxj9PgQuT08XQpwkM_rof_wEJPjAqnaHVl2Pdnv0oXrBTA';
export const DEFAULT_AVATAR = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLy8NU6RRNip2WDB4qGlt3tbRWu12Ro5WUpRq_P_uixsqDv_QlrRZKwj1LGFWdkewiUvq8lZ2E9CKWopwON-NdX-CrhKRzVHlVA8Ge2nVUc26JuRF6vC4UhdAUdrK9TyT36-iOp2A8uLRnUOetloFmb4LIV4BrP-c29FTTJgE0hcVtqgAIcclzgROAk82_zO1U4efOy6Xi0KomuBNXluQ0huG6JvoQo92bXkW-o4cz6cR9zE0OMqPEkcNEN82MzsdmUA';

// Nilai awal / cadangan saat Supabase kosong atau belum siap.
export const EMPTY_PORTFOLIO: PortfolioData = {
  HERO_BG_IMAGE: DEFAULT_HERO_BG,
  AVATAR_IMAGE: DEFAULT_AVATAR,
  PROFILE_INFO: DEFAULT_PROFILE_INFO,
  PROJECTS: [],
  GALLERY_ITEMS: [],
  EXPERIENCES: [],
  TECH_STACK_CATEGORIES: [],
  ACADEMIC: {
    degree: 'D4 Teknologi Rekayasa Perangkat Lunak',
    institution: 'Universitas Pendidikan Ganesha (Undiksha)',
    graduation: 'Lulus 2026',
    highSchool: { name: 'SMA Taruna Mandara', graduation: 'Lulus 2019' },
    organizations: [
      { role: 'Anggota Aktif', period: '2026 — Sekarang', organization: 'PKBI Buleleng' },
      { role: 'Anggota BEM Fakultas', period: '2023 — 2025', organization: 'BEM Fakultas Teknik & Kejuruan Undiksha' }
    ],
    certifications: [
      { title: 'Sertifikat AI Google', year: '2026', issuer: 'Google Career Certificates' },
      { title: 'Sertifikat Tim Robotik KRI', year: '2024', issuer: 'Kontes Robot Indonesia (KRI)' },
      { title: 'Sertifikat LO KMI Expo Undiksha', year: '2023', issuer: 'Kewirausahaan Mahasiswa Indonesia (KMI)' }
    ]
  },
  SOCIAL_LINKS: [
    { name: 'GitHub', label: 'Repositori & Proyek', href: 'https://github.com' },
    { name: 'Instagram', label: '@gedebramanda', href: 'https://instagram.com' },
    { name: 'LinkedIn', label: 'Profil Profesional', href: 'https://linkedin.com' },
    { name: 'Twitter / X', label: 'Update Teknologi', href: 'https://twitter.com' },
    { name: 'WhatsApp', label: '087747350030', href: 'https://wa.me/6287747350030' }
  ],
};

// ---------- mapper snake_case (DB) -> camelCase (tipe Anda) ----------
const n = <T,>(v: T | null | undefined, d: T): T => (v === null || v === undefined ? d : v);

const toProject = (r: any): Project => ({
  id: r.id ?? String(Math.random()),
  title: r.title ?? '',
  tagline: n(r.tagline, ''),
  category: n(r.category, 'VR / AR & 3D'),
  badge: n(r.badge, 'Live App'),
  badgeType: n(r.badge_type, 'live'),
  period: n(r.period, ''),
  image: n(r.image, DEFAULT_HERO_BG),
  tags: n(r.tags, []),
  metrics: n(r.metrics, ''),
  summary: n(r.summary, ''),
  problem: n(r.problem, ''),
  solution: n(r.solution, ''),
  architecture: n(r.architecture, []),
  demoUrl: n(r.demo_url, ''),
} as Project);

const toGallery = (r: any): GalleryItem => ({
  id: r.id ?? String(Math.random()),
  title: r.title ?? '',
  category: n(r.category, 'VR/AR & 3D'),
  image: n(r.image, DEFAULT_HERO_BG),
  caption: n(r.caption, ''),
  aspect: n(r.aspect, 'wide'),
  specs: n(r.specs, ''),
  year: n(r.year, '2026'),
} as GalleryItem);

const toExperience = (r: any): Experience => ({
  id: r.id ?? String(Math.random()),
  role: r.role ?? '',
  period: n(r.period, ''),
  company: n(r.company, ''),
  location: n(r.location, ''),
  type: n(r.type, ''),
  description: n(r.description, ''),
  bulletPoints: n(r.bullet_points, []),
  tags: n(r.tags, []),
  isCurrent: !!r.is_current,
} as Experience);

const toStack = (r: any): StackCategory => ({
  title: r.title ?? '',
  tier: n(r.tier, ''),
  color: n(r.color, '#c084fc'),
  skills: n(r.skills, []),
} as StackCategory);

const toAcademic = (r: any): AcademicCredential => ({
  degree: n(r.degree, 'D4 Teknologi Rekayasa Perangkat Lunak'),
  institution: n(r.institution, 'Universitas Pendidikan Ganesha (Undiksha)'),
  graduation: n(r.graduation, 'Lulus 2026'),
  highSchool: n(r.high_school, { name: 'SMA Taruna Mandara', graduation: 'Lulus 2019' }),
  organizations: n(r.organizations, []),
  certifications: n(r.certifications, []),
} as AcademicCredential);

const toProfile = (r: any): ProfileInfo => ({
  name: n(r.name, DEFAULT_PROFILE_INFO.name),
  title: n(r.title, DEFAULT_PROFILE_INFO.title),
  phone: n(r.phone, DEFAULT_PROFILE_INFO.phone),
  formattedPhone: n(r.formatted_phone, DEFAULT_PROFILE_INFO.formattedPhone),
  email: n(r.email, DEFAULT_PROFILE_INFO.email),
  location: n(r.location, DEFAULT_PROFILE_INFO.location),
  address: n(r.address, DEFAULT_PROFILE_INFO.address),
  summary: n(r.summary, DEFAULT_PROFILE_INFO.summary),
});

// ---------- loader ----------
const fetchTable = async (table: string, orderColumn?: string) => {
  if (!supabase) return [];
  if (orderColumn) {
    try {
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .order(orderColumn, { ascending: true });
      if (!error && data) return data;
    } catch (e) {
      console.warn(`[supabase] order column "${orderColumn}" failed on "${table}", falling back to unordered select`, e);
    }
  }
  const { data, error } = await supabase.from(table).select('*');
  if (error) {
    console.warn(`[supabase] fetch error on table "${table}":`, error);
    return [];
  }
  return data ?? [];
};

export async function loadPortfolioData(
  onProgress?: (percent: number, statusMessage: string) => void
): Promise<PortfolioData> {
  if (!supabase) {
    console.warn('[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY belum diset');
    onProgress?.(100, 'Sistem Client tidak tersedia');
    return EMPTY_PORTFOLIO;
  }

  onProgress?.(10, 'Inisialisasi koneksi...');

  const safe = async (table: string, orderColumn?: string): Promise<any[]> => {
    try { 
      return await fetchTable(table, orderColumn); 
    } catch (e) { 
      console.warn(`[supabase] gagal memuat "${table}":`, e); 
      return []; 
    }
  };

  onProgress?.(25, 'Memuat Profil & Pengaturan Situs...');
  const [settings, profile] = await Promise.all([
    safe('site_settings', 'key'),
    safe('profile', 'id'),
  ]);

  onProgress?.(50, 'Mengambil Data Proyek & Galeri Album...');
  const [projects, gallery] = await Promise.all([
    safe('projects', 'id'),
    safe('gallery_items', 'id'),
  ]);

  onProgress?.(75, 'Memuat Pengalaman Kerja & Tech Stack Tiers...');
  const [exps, stack] = await Promise.all([
    safe('experiences', 'sort_order'),
    safe('stack_categories', 'sort_order'),
  ]);

  onProgress?.(90, 'Memuat Data Pendidikan & Link Media Sosial...');
  const [academic, social] = await Promise.all([
    safe('academic', 'id'),
    safe('social_links', 'sort_order'),
  ]);

  onProgress?.(100, 'Sinkronisasi Data Selesai!');


  const setting = (k: string) => settings.find((s: any) => s.key === k)?.value ?? '';

  const heroBg = setting('hero_bg_image');
  const avatarImg = setting('avatar_image');

  return {
    HERO_BG_IMAGE: heroBg || DEFAULT_HERO_BG,
    AVATAR_IMAGE: avatarImg || DEFAULT_AVATAR,
    PROFILE_INFO: profile[0] ? toProfile(profile[0]) : DEFAULT_PROFILE_INFO,
    PROJECTS: projects.map(toProject),
    GALLERY_ITEMS: gallery.map(toGallery),
    EXPERIENCES: exps.map(toExperience),
    TECH_STACK_CATEGORIES: stack.map(toStack),
    ACADEMIC: academic[0] ? toAcademic(academic[0]) : EMPTY_PORTFOLIO.ACADEMIC,
    SOCIAL_LINKS: social.length > 0 
      ? social.map((s: any) => ({ name: s.name, label: s.label, href: s.href })) 
      : EMPTY_PORTFOLIO.SOCIAL_LINKS,
  };
}
