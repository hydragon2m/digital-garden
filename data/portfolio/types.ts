export type Language = "vi" | "en";

export interface Profile {
  name: string;
  role: string;
  bio: string;
  location: string;
  experienceLabel: string;
}

export interface ExperienceType {
  role: string;
  company: string;
  period: string;
  context: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectType {
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  repo?: string;
  docs?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface EducationType {
  school: string;
  degree: string;
  period: string;
}

export interface ArchitectureStep {
  nodes: string[];
  edges: string[];
  text: string;
  failure?: boolean;
}

export interface LocalizedPortfolioContent {
  profile: Profile;
  experience: ExperienceType[];
  projects: ProjectType[];
  skills: SkillGroup[];
  education: EducationType[];
  architecture: {
    title: string;
    intro: string;
    happyPath: ArchitectureStep[];
    failurePath: ArchitectureStep[];
    notes: string[];
  };
}

export interface SocialLinks {
  email: string;
  phone: string;
  linkedin: string;
  gitlab: string;
  github?: string;
}

export interface SeoData {
  title: string;
  description: string;
  author: string;
  jobTitle: string;
  image: string;
  url: string;
  keywords: string[];
}
