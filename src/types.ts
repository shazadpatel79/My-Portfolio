export interface Project {
  id: string;
  title: string;
  brand: string;
  category: 'Branding' | 'Social Media' | 'Digital Marketing' | 'Creative' | 'Web Projects';
  tagline: string;
  thumbnail: string;
  accentColor: string;
  tags: string[];
  overview: string;
  objective: string;
  problemStatement: string;
  targetAudience: string;
  myRole: string[];
  strategy: string[];
  execution: string[];
  toolsUsed: string[];
  outcome: string[];
  metrics?: { label: string; value: string; growth?: string }[];
  visualGallery: {
    type: 'image' | 'graphic' | 'palette' | 'metric';
    title: string;
    caption: string;
    url?: string;
  }[];
}

export interface SkillCategory {
  category: 'Digital Marketing' | 'Branding & Marketing' | 'Analytics' | 'Creative';
  description: string;
  skills: {
    name: string;
    description: string;
    level: 'Core' | 'Advanced' | 'Proficient';
    iconName: string;
    tags: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Internship' | 'Academic Leadership' | 'Freelance';
  summary: string;
  responsibilities: string[];
  keyAchievements: string[];
  skillsDeveloped: string[];
  toolsUsed: string[];
}

export interface EducationItem {
  degree: string;
  specialization: string;
  year: string;
  institution: string;
  expectedGraduation: string;
  status: string;
  scores: {
    sem: string;
    sgpa: string;
    highlight: string;
  }[];
  keyCourses: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuingOrg: string;
  issueDate: string;
  credentialId: string;
  category: 'Analytics' | 'Marketing' | 'Social Media' | 'Strategy';
  skills: string[];
  verificationUrl: string;
  badgeColor: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: 'Academic' | 'Competition' | 'Internship' | 'Leadership';
  description: string;
  impact: string;
}

export interface ToolItem {
  name: string;
  category: 'Design' | 'Analytics' | 'Marketing & Ads' | 'Video & Motion' | 'AI & Tech';
  description: string;
  icon: string;
  useCase: string;
}

export interface CreativeItem {
  id: string;
  title: string;
  category: 'Social Creatives' | 'Campaign Posters' | 'Motion & Video' | 'Brand Identity' | 'Decks';
  clientOrBrand: string;
  description: string;
  tags: string[];
  aspectRatio: string;
  imageUrl: string;
}

export interface GA4EventRecord {
  id: string;
  timestamp: string;
  eventName: 'page_view' | 'project_view' | 'resume_download' | 'contact_form_submit' | 'social_link_click' | 'email_click' | 'custom_event';
  parameters: Record<string, string | number | boolean>;
  isConversion: boolean;
}
