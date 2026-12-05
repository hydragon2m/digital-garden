export type Language = "vi" | "en";

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  experienceLabel: string;
  availability: string;
  resumeLink?: string;
}

export interface Principle {
  title: string;
  desc: string;
}

export interface Impact {
  value: string;
  label: string;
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
  problem: string;
  decisions: string[];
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
  /** Ids of nodes highlighted at this step */
  nodes: string[];
  /** Ids of edges ("from-to") highlighted at this step */
  edges: string[];
  text: string;
  failure?: boolean;
}

export interface LocalizedPortfolioContent {
  profile: Profile;
  impact: Impact[];
  principles: Principle[];
  experience: ExperienceType[];
  projects: ProjectType[];
  skills: SkillGroup[];
  education: EducationType[];
  architecture: {
    title: string;
    intro: string;
    happyPath: ArchitectureStep[];
    failurePath: ArchitectureStep[];
    tradeoffs: string[];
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
