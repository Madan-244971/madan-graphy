
export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  tech: string[];
  result: string;
  image: string;
  category: 'AI' | 'Full-stack' | 'Automation' | 'Academic';
  codeLink?: string;
  demoLink?: string;
  architecture?: {
    flow: string;
    logic: string[];
  };
  files?: {
    name: string;
    language: string;
    content: string;
  }[];
}

export interface Skill {
  name: string;
  proficiency: number;
  category: 'Frontend' | 'Backend' | 'AI/ML' | 'DevOps';
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ATSResult {
  score: number;
  identifiedRole: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}
