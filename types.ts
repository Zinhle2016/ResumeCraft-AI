export type TemplateType = 'modern' | 'classic' | 'minimal';

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  targetRole?: string;
  industryKeywords?: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    profilePicture?: string; // Optional URL for profile picture
    summary: string;
  };
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
}

export interface AnalysisResult {
  score: number;
  feedback: string[];
}

export const INITIAL_RESUME_DATA: ResumeData = {
  targetRole: "Senior Frontend Developer",
  industryKeywords: "React, TypeScript, Tailwind, AI Integration",
  personalInfo: {
    fullName: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "alexj.dev",
    linkedin: "linkedin.com/in/alexj",
    profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
    summary: "Results-driven software engineer with 5+ years of experience in full-stack development. Proven track record of delivering scalable web applications and optimizing system performance.",
  },
  experience: [
    {
      id: '1',
      company: "Tech Solutions Inc.",
      position: "Senior Frontend Developer",
      startDate: "01/2021",
      endDate: "",
      current: true,
      description: "Architected and executed the re-platforming of a monolithic frontend to React 18, accelerating page load by 40%.\nChampioned engineering best practices through comprehensive peer code reviews and targeted mentorship for junior developers.",
    }
  ],
  education: [
    {
      id: '1',
      institution: "B.S. Computer Science",
      degree: "State University",
      startDate: "2015",
      endDate: "2019",
      current: false,
      description: "Graduated Magna Cum Laude.",
    }
  ],
  skills: [
    { id: '1', name: "React", level: "Expert" },
    { id: '2', name: "TypeScript", level: "Advanced" },
    { id: '3', name: "Node.js", level: "Advanced" },
    { id: '4', name: "Tailwind CSS", level: "Expert" },
    { id: '5', name: "GraphQL", level: "Advanced" },
    { id: '6', name: "AWS", level: "Intermediate" },
  ],
  projects: [
    {
      id: '1',
      name: "ResumeCraft AI",
      description: "A React-based resume builder leveraging Gemini API for content generation.",
      link: "github.com/alexdoe/resumecraft",
    }
  ]
};