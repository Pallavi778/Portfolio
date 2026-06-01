/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Skill, Experience, Achievement, Testimonial, CodingProfile } from "./types";

export const PALLAVI_STATS = [
  { label: "DSA Problems Solved", value: 300, suffix: "+" },
  { label: "Technologies Learned", value: 8, suffix: "+" },
  { label: "Years of Coding Experience", value: 4, suffix: "" }
];

export const SKILLS_DATA: Skill[] = [
  // Programming Languages
  { name: "C++", level: 90, category: "Frontend" }, // We will map categories manually in UI for "Languages"
  { name: "JavaScript", level: 92, category: "Frontend" },

  // Frontend
  { name: "HTML", level: 95, category: "Frontend" },
  { name: "CSS", level: 93, category: "Frontend" },
  { name: "React", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Bootstrap", level: 85, category: "Frontend" },

  // Backend
  { name: "Node.js", level: 86, category: "Backend" },
  { name: "Express.js", level: 88, category: "Backend" },

  // Database
  { name: "MongoDB", level: 84, category: "Database" },
  { name: "MySQL", level: 82, category: "Database" },

  // Tools
  { name: "Git", level: 88, category: "Tools" },
  { name: "GitHub", level: 90, category: "Tools" },
  { name: "Postman", level: 85, category: "Tools" },
  { name: "VS Code", level: 95, category: "Tools" }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "aspirin-lab",
    name: "Virtual Lab – Aspirin Synthesis Simulation",
    description: "An interactive web-based chemistry laboratory simulation that enables students to perform the Aspirin Synthesis experiment virtually through realistic equipment interactions.",
    longDescription: "An interactive web-based chemistry laboratory simulation that enables students to perform the Aspirin Synthesis experiment virtually through realistic equipment interactions, reaction animations, drag-and-drop controls, and guided learning workflows. Developed for the National Virtual Labs initiative under MHRD at IIT Kanpur.",
    problemSolved: "Bypasses geographical and resource constraints for students by offering highly interactive experiment simulation cycles with zero real-world hazard levels or material costs.",
    techStack: ["HTML", "CSS", "JavaScript", "Canvas API"],
    liveUrl: "https://github.com/Pallavi778/virtual-aspirin-syn",
    githubUrl: "https://github.com/Pallavi778/virtual-aspirin-syn",
    category: "Web App",
    image: "linear-gradient(135deg, #0F766E 0%, #0284C7 100%)"
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "exp-1",
    role: "Intern – Virtual Labs (National Level Project)",
    company: "Indian Institute of Technology (IIT) Kanpur, India",
    duration: "Jan 2024 – Apr 2024",
    responsibilities: [
      "Developed an interactive aspirin synthesis simulation for the National Virtual Labs initiative under MHRD.",
      "Implemented realistic animations and interactions using HTML, CSS, and JavaScript."
    ],
    skillsGained: ["HTML", "CSS", "JavaScript", "Canvas API", "UI/UX Modeling", "State Flow"]
  }
];

export const EDUCATION_DATA = {
  college: "Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur",
  degree: "B.Tech",
  branch: "Information Technology",
  cgpa: "8.41",
  graduationYear: "Present (Started 2023)",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Machine Learning",
    "Web Development"
  ]
};

export const CERTIFICATIONS_DATA = [
  {
    title: "Full Stack Development",
    issuer: "Industry Academy & Professional Bootcamps",
    date: "2025",
    credentialUrl: "#"
  },
  {
    title: "Web Development Specialist",
    issuer: "Global Tech Badging Council",
    date: "2025",
    credentialUrl: "#"
  },
  {
    title: "Advanced JavaScript Programming",
    issuer: "Technical Training Institute",
    date: "2024",
    credentialUrl: "#"
  },
  {
    title: "React Component Architectures",
    issuer: "Frontend Developers Certification",
    date: "2025",
    credentialUrl: "#"
  },
  {
    title: "Node.js & Express API Design",
    issuer: "Server Architecture Specialists",
    date: "2025",
    credentialUrl: "#"
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: "ach-1",
    title: "Student Research Showcase at IIT Kanpur",
    issuer: "IIT Kanpur CSE Academic Mentorship",
    date: "December 2025",
    description: "Recognized for developing the Virtual Aspirin Synthesis Lab, enabling digital chemistry simulation environments for modern classrooms.",
    iconType: "trophy"
  },
  {
    id: "ach-2",
    title: "Top Student Rank List Merit",
    issuer: "Dr. Ambedkar Institute of Technology",
    date: "Continuous 2023 - 2026",
    description: "Aconsistent topper with an overall average 8.2 CGPA in core computer systems design, computer networks, and object-oriented architectures.",
    iconType: "award"
  },
  {
    id: "ach-3",
    title: "Active Open-Source Contributor",
    issuer: "GitHub Engineering Hub",
    date: "Present",
    description: "Maintained multiple open repositories assisting peers on lab simulation parameters, documentation, and dynamic canvas rendering tools.",
    iconType: "star"
  }
];

export const CODING_PROFILES_DATA: CodingProfile[] = [
  {
    id: "prof-lc",
    platform: "LeetCode",
    username: "Pallaviengi7",
    statistics: [
      { label: "Questions Solved", value: "300+" },
      { label: "Rating Metric", value: "Active" },
      { label: "Primary Language", value: "C++" }
    ],
    externalUrl: "https://leetcode.com/u/Pallaviengi7/"
  },
  {
    id: "prof-gfg",
    platform: "GeeksforGeeks",
    username: "pallavi_tripathi01",
    statistics: [
      { label: "DSA Practice Count", value: "150+" },
      { label: "Score Achieved", value: "850+" },
      { label: "Articles & Guides", value: "1" }
    ],
    externalUrl: "https://www.geeksforgeeks.org/user/pallavi_tripathi01/"
  },
  {
    id: "prof-git",
    platform: "GitHub",
    username: "Pallavi778",
    statistics: [
      { label: "Public Repos", value: "12+" },
      { label: "Primary Focus", value: "Full Stack" },
      { label: "Contributions", value: "400+" }
    ],
    externalUrl: "https://github.com/Pallavi778"
  },
  {
    id: "prof-li",
    platform: "LinkedIn",
    username: "Pallavi Tripathi",
    statistics: [
      { label: "Role Alignment", value: "Software Engineer" },
      { label: "Connections", value: "500+" },
      { label: "Technical Endorsements", value: "Top-Tier" }
    ],
    externalUrl: "https://www.linkedin.com/in/pallavi-tripathi-97b951361?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  }
];
