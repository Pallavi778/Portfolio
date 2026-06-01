/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  problemSolved: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  category: "Web App" | "AI/ML Integration" | "E-Commerce" | "System Tool";
  image: string; // Dynamic CSS gradient/styling wrapper or SVG mockup
}

export interface Skill {
  name: string;
  level: number; // 0-100 indicating competency
  category: "Frontend" | "Backend" | "Database" | "Tools";
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  skillsGained: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  iconType: "award" | "trophy" | "star" | "code";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  feedback: string;
  avatarSeed: string; // For generating stylish visual placeholders
}

export interface CodingProfile {
  id: string;
  platform: "GitHub" | "LeetCode" | "GeeksforGeeks" | "LinkedIn";
  username: string;
  statistics: { label: string; value: string }[];
  externalUrl: string;
}
