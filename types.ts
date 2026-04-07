export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  year: string;
}

export type TemplateId = 'standard' | 'minimalist' | 'sidebar';

export interface ResumeData {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  objective: string;
  summary: string;
  hardSkills: string; 
  softwareSkills: string;
  experience: Experience[];
  education: Education[];
  photoBase64: string | null;
  templateId: TemplateId;
}

export enum GeneratorType {
  SUMMARY = 'SUMMARY',
  EXPERIENCE = 'EXPERIENCE',
  PHOTO_EDIT = 'PHOTO_EDIT'
}