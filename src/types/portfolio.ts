export type Lang = 'en' | 'id';

export type Discipline = 'full-stack' | 'mobile' | 'backend';

export interface LocalizedString {
  en: string;
  id?: string;
}

export interface LocalizedList {
  en: string[];
  id?: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: LocalizedString;
  availability: LocalizedString;
  location: string;
  summary: LocalizedString;
  about: LocalizedString;
  cvSummary: LocalizedString;
  portrait: string;
  portraitAlt: LocalizedString;
  portfolioUrl: string;
}

export interface HighlightItem {
  value: string;
  label: LocalizedString;
}

export interface ProjectLink {
  label: LocalizedString;
  url: string;
  type: 'case-study' | 'github' | 'article' | 'demo';
}

export interface CaseStudyScreenshot {
  image: string;
  caption: LocalizedString;
}

export interface CaseStudyData {
  problem: LocalizedString;
  architecture: LocalizedString;
  decisions: LocalizedList;
  outcomes: LocalizedList;
  screenshots?: CaseStudyScreenshot[];
}

export interface ProjectItem {
  slug: string;
  order: number;
  published: boolean;
  includeInCv: boolean;
  featured: boolean;
  disciplines: Discipline[];
  period: string;
  organization: string;
  role: LocalizedString;
  title: LocalizedString;
  badge?: LocalizedString;
  summary: LocalizedString;
  cvBullets: LocalizedList;
  caseStudy: CaseStudyData;
  tech: string[];
  links?: ProjectLink[];
}

export interface ExperienceItem {
  order: number;
  published: boolean;
  includeInCv: boolean;
  role: LocalizedString;
  badge?: LocalizedString;
  company: string;
  period: string;
  bullets: LocalizedList;
  tech: string[];
}

export interface SkillGroup {
  order: number;
  published: boolean;
  includeInCv: boolean;
  category: LocalizedString;
  items: string[];
}

export interface EducationData {
  institution: string;
  degree: LocalizedString;
  gpa: string;
  period: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  published: boolean;
  includeInCv: boolean;
}

export interface ContactLink {
  label: string;
  value: string;
  url: string;
  icon: 'mail' | 'linkedin' | 'github' | 'whatsapp' | 'instagram';
}

export interface ContactData {
  heading: LocalizedString;
  text: LocalizedString;
  email: string;
  links: ContactLink[];
}

export interface ServiceItem {
  id: string;
  order: number;
  published: boolean;
  title: LocalizedString;
  description: LocalizedString;
  deliverables: string[];
}

export interface PortfolioData {
  profile: ProfileData;
  highlights: HighlightItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationData;
  certifications: CertificationItem[];
  services?: ServiceItem[];
  contact: ContactData;
  footer: LocalizedString;
}
