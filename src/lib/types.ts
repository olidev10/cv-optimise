export interface ContactInfo {
  phone: string;
  email: string;
  location?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  codingame?: string;
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export interface EducationEntry {
  id: string;
  school: string;
  location: string;
  period: string;
  degree: string;
  bullets: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  codeUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface ResumeData {
  id: string;
  meta: {
    title: string;
    createdAt: string;
    updatedAt: string;
  };
  personal: {
    name: string;
    jobTitle: string;
    subtitle?: string;
    summary?: string;
    photo?: string;
    age?: number;
    seekingType?: string;
    seekingDetails?: string;
  };
  contact: ContactInfo;
  languages: Language[];
  softSkills: string[];
  interests: string[];
  mobility?: string;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillCategory[];
  referent?: {
    name: string;
    company: string;
    email: string;
  };
}
