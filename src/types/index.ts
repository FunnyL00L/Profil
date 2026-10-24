export type ProjectCategory = 'VR / AR & 3D' | 'IoT & Hardware' | 'Web & Desktop' | 'AI & Systems';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  badge: string;
  badgeType: 'live' | 'metric' | 'saas' | 'concept';
  image: string;
  tags: string[];
  metrics?: string;
  summary: string;
  period?: string;
  problem: string;
  solution: string;
  architecture: string[];
  demoUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'VR/AR & 3D' | 'IoT & Hardware' | 'Web & Systems' | 'Interactive AI' | 'Photography';
  image: string;
  caption: string;
  aspect: 'square' | 'wide' | 'tall';
  specs?: string;
  year: string;
}

export interface Experience {
  id: string;
  role: string;
  period: string;
  company: string;
  location: string;
  type: string;
  description: string;
  bulletPoints?: string[];
  tags: string[];
  isCurrent?: boolean;
}

export interface StackCategory {
  title: string;
  tier: string;
  color: string;
  skills: {
    name: string;
    description: string;
    level: number;
  }[];
}

export interface AcademicCredential {
  degree: string;
  institution: string;
  graduation: string;
  highSchool: {
    name: string;
    graduation: string;
  };
  certifications: {
    title: string;
    year: string;
    issuer: string;
  }[];
  organizations: {
    role: string;
    period: string;
    organization: string;
  }[];
}
