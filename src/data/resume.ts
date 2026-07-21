export const profile = {
  name: "Sajitha M",
  titles: ["Software Developer", "Computer Science and Business Systems Student"],
  typingRoles: [
    "Java Developer",
    "Python Programmer",
    "Web Developer",
    "Problem Solver",
  ],
  objective:
    "Enthusiastic Computer Science and Business Systems student with strong problem-solving and technical skills. Seeking an opportunity to start my career in a reputed organization, gain industry experience, and grow professionally while contributing effectively to the company.",
  photo: "/profile.png",
  resumeFile: "/Sajitha_CV.pdf",
  dob: "09-02-2006",
};

export const contact = {
  phone: "+91 96008 58285",
  phoneHref: "tel:+919600858285",
  email: "sajithasajitha613@gmail.com",
  linkedin: "https://www.linkedin.com/in/sajitha-m-822a07386",
  linkedinLabel: "linkedin.com/in/sajitha-m-822a07386",
  github: "https://github.com/sajitha-09",
  githubLabel: "github.com/sajitha-09",
  address: "5/257, Meenachipalayam, Namakkal Dt., Tamil Nadu, India",
};

export type Stat = { label: string; value: number; suffix?: string };

export const stats: Stat[] = [
  { label: "CGPA", value: 8.35 },
  { label: "Projects", value: 2, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "+" },
  { label: "Internships", value: 2 },
];

export type SkillGroup = {
  title: string;
  skills: { name: string; level: number }[];
};

export const technicalSkills: SkillGroup = {
  title: "Technical Skills",
  skills: [
    { name: "Java", level: 85 },
    { name: "Python", level: 80 },
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "MS Office Suite (Excel, Word, PowerPoint)", level: 80 },
  ],
};

export const tools: SkillGroup = {
  title: "Tools",
  skills: [
    { name: "IntelliJ IDEA", level: 80 },
    { name: "Visual Studio Code", level: 90 },
    { name: "GitHub", level: 82 },
    { name: "Netlify", level: 78 },
  ],
};

export const softSkills: string[] = [
  "Communication",
  "Team Collaboration",
  "Time Management",
  "Adaptability",
  "Creativity & Innovation",
  "Planning & Organisation",
];

export type Project = {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  theme: "agriculture" | "learning";
};

export const projects: Project[] = [
  {
    title: "Crop and Soil Management",
    description:
      "Developed an AI-based Farmers Disease Diagnostic Mobile Portal using CNN and SVM for crop and livestock disease detection, integrated with NLP and sensor-based real-time analysis to provide smart crop and fertilizer recommendations for sustainable farming.",
    highlights: [
      "CNN & SVM models for crop and livestock disease detection",
      "NLP + sensor-based real-time analysis",
      "Smart crop and fertilizer recommendations for sustainable farming",
    ],
    technologies: ["Python", "CSS", "HTML", "SQL", "Bootstrap"],
    githubUrl: "https://github.com/sajitha-09",
    theme: "agriculture",
  },
  {
    title: "E-Learning System",
    description:
      "Developed a responsive e-learning web application using React with interactive UI components and dynamic content rendering. Implemented course browsing features and optimized the platform for a seamless user experience across multiple devices.",
    highlights: [
      "Interactive UI components with dynamic content rendering",
      "Course browsing features & responsive UI",
      "Optimized for a seamless experience across devices",
      "Deployed on Netlify",
    ],
    technologies: ["JavaScript", "CSS", "HTML", "Bootstrap", "API", "Netlify"],
    liveUrl: "https://elegant-daffodil-b28708.netlify.app",
    liveLabel: "elegant-daffodil-b28708.netlify.app",
    githubUrl: "https://github.com/sajitha-09",
    theme: "learning",
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    degree: "B.Tech Computer Science and Business Systems",
    institution: "VSB Engineering College",
    period: "September 2023 – Present",
    detail: "CGPA: 8.35",
  },
  {
    degree: "Higher Secondary Education (12th)",
    institution: "Vivekananda Matric Higher Secondary School",
    period: "June 2022 – March 2023",
    detail: "Percentage: 71%",
  },
];

export type Internship = {
  role: string;
  company: string;
  description: string;
  highlights: string[];
};

export const internships: Internship[] = [
  {
    role: "SQL and Data Science",
    company: "Litz Tech",
    description:
      "Completed an internship on a Car Rental Management System using SQL and Data Science concepts for database management and data analysis.",
    highlights: ["Database", "Data Analysis", "SQL"],
  },
  {
    role: "Cloud Computing (AWS/Azure)",
    company: "Litz Tech",
    description:
      "Worked on designing scalable cloud infrastructure using AWS/Azure with hands-on experience in networking, storage, compute services, and infrastructure automation.",
    highlights: ["AWS", "Azure", "Networking", "Storage", "Infrastructure"],
  },
];

export type Certification = {
  title: string;
  issuer: string;
};

export const certifications: Certification[] = [
  { title: "AWS Certification", issuer: "Udemy" },
  { title: "Data Science & Cloud Computing", issuer: "NASSCOM" },
  { title: "Cloud Computing", issuer: "NPTEL" },
  { title: "Java Foundation & Python Foundation", issuer: "Infosys Springboard" },
  { title: "Agentblazer Champion 2025 Badge", issuer: "Salesforce" },
  { title: "Data Analyst (Course Completion Badge)", issuer: "SAP" },
];

export const languages: string[] = ["Tamil (Native)", "English"];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Internships", href: "#internships" },
  { label: "Certifications", href: "#certifications" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
