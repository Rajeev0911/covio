export interface Portfolio {
  id: string;
  userId: string;
  studioName: string;
  slug: string;
  bio: string | null;
  instagram: string | null;
  linkedin: string | null;
  whatsapp: string | null;
  createdAt: Date;
  projects?: Project[];
}

export interface Project {
  id: string;
  portfolioId: string;
  title: string;
  overview: string | null;
  goals: string | null;
  challenges: string | null;
  concept: string | null;
  budgetRange: string | null;
  beforeImage: string | null;
  afterImage: string | null;
  createdAt: Date;
}

export interface Lead {
  id: string;
  portfolioId: string;
  name: string;
  email: string;
  budget: string | null;
  timeline: string | null;
  message: string | null;
  createdAt: Date;
}

export interface ProjectFormData {
  title: string;
  overview?: string;
  goals?: string;
  challenges?: string;
  concept?: string;
  budgetRange?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface LeadFormData {
  name: string;
  email: string;
  budget?: string;
  timeline?: string;
  message?: string;
}