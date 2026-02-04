export interface Project {
  title: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface Experience {
  company: string;
  role: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export enum SectionId {
  Home = 'home',
  About = 'about',
  Skills = 'skills',
  Projects = 'projects',
  Experience = 'experience',
  SystemDesign = 'system-design',
  Contact = 'contact'
}
