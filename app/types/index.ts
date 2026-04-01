// app/types/index.ts

export interface Project {
  id: string;
  title: string;
  description: string;
  tools: string[];
  impact: string;
  category: "BI" | "Automation" | "Data" | "Dashboard" | "Reporting";
  accentColor: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  accentColor: string;
}

export interface Tool {
  name: string;
  category: "Analytics" | "Automation" | "Database" | "Language" | "Platform";
  proficiency: "Expert" | "Advanced" | "Proficient";
}

export interface KPICard {
  label: string;
  value: string;
  suffix?: string;
  description: string;
  accentColor: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  problem: string;
  approach: string;
  solution: string;
  impact: string[];
  tools: string[];
}