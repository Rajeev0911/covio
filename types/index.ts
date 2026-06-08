export interface Portfolio {
  id: string;
  userId: string;
  studioName: string;
  slug: string;
  category: string;
  subCategory: string | null;
  featuredImage: string | null;
  bio: string | null;
  instagram: string | null;
  linkedin: string | null;
  whatsapp: string | null;
  locationAddress: string | null;
  createdAt: Date;
  projects?: Project[];
  sections?: Section[];
  faqs?: Faq[];
  testimonials?: Testimonial[];
  footerLinks?: FooterLink[];
  processSteps?: ProcessStep[];
}

export interface ProcessStep {
  id: string;
  portfolioId: string;
  title: string;
  description: string | null;
  order: number;
}

export interface Section {
  id: string;
  portfolioId: string;
  title: string;
  content: string | null;
  image: string | null;
  order: number;
}

export interface Faq {
  id: string;
  portfolioId: string;
  question: string;
  answer: string;
  order: number;
}

export interface Testimonial {
  id: string;
  portfolioId: string;
  clientName: string;
  clientRole: string | null;
  content: string;
  image: string | null;
  order: number;
}

export interface FooterLink {
  id: string;
  portfolioId: string;
  label: string;
  url: string;
  order: number;
}

export interface Project {
  id: string;
  portfolioId: string;
  title: string;
  location: string | null;
  area: string | null;
  services: string | null;
  year: string | null;
  overview: string | null;
  goals: string | null;
  challenges: string | null;
  concept: string | null;
  budgetRange: string | null;
  beforeImage: string | null;
  afterImage: string | null;
  customFields?: any;
  createdAt: Date;
}

export interface ProjectFormData {
  title: string;
  location?: string;
  area?: string;
  services?: string;
  year?: string;
  overview?: string;
  goals?: string;
  challenges?: string;
  concept?: string;
  budgetRange?: string;
  beforeImage?: string;
  afterImage?: string;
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

export interface LeadFormData {
  name: string;
  email: string;
  budget?: string;
  timeline?: string;
  message?: string;
}
