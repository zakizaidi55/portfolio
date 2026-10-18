export interface Experience {
  company: string;
  position: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  cgpa: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
  fullWidth?: boolean;
}

export const socialLinks = {
  github: 'https://github.com/zakizaidi55',
  linkedin: 'https://www.linkedin.com/in/zaki-zaidi-510561188/',
  leetcode: 'https://leetcode.com/u/zaki_zaidi/',
  email: 'zakizaidi55@gmail.com',
  phone: '+91 8755175042',
};

export const personalInfo = {
  name: 'Zaki Zaidi',
  title: 'Software Engineer',
  summary: `Software Engineer with 4+ years of experience building scalable full-stack applications and backend services using Node.js, React, TypeScript, and microservices architecture, with hands-on experience integrating AI/LLM APIs (OpenAI, Groq) into production applications.`,
  location: 'Bangalore, Karnataka, India',
};

export const typewriterTexts = [
  'Software Engineer',
  'Full-Stack Developer',
  'React Specialist',
  'Node.js Expert',
  'AI Integration Engineer',
  'Problem Solver',
];

export const stats = [
  { number: 4, label: 'Years Experience', suffix: '' },
  { number: 30, label: 'UI Components Built', suffix: '+' },
  { number: 10, label: 'Production Features', suffix: '+' },
  { number: 70, label: 'Test Coverage', suffix: '%' },
];

export const experiences: Experience[] = [
  {
    company: 'Kyndryl',
    position: 'Software Development Engineer 2',
    location: 'Bangalore, Karnataka',
    duration: 'Nov 2024 - Present',
    description: [
      'Built and enhanced enterprise internal admin dashboard modules for system monitoring, user management, and RBAC configuration used by 15+ internal operators and platform administrators',
      'Designed and developed RESTful APIs using Node.js and Express powering 6+ internal admin modules including policy management, user onboarding, and access control',
      'Designed and implemented a fine-grained RBAC access control system with role-permission mapping supporting 5+ roles and 15+ permissions to enforce secure API authorization across internal admin services',
      'Integrated JWT-based authentication and OTP login workflows, strengthening security across internal admin services',
      'Implemented Redis-based caching for authentication sessions, reducing database lookups and improving API response latency by ~30%',
      'Improved dashboard performance using lazy loading and optimized API queries, reducing initial page load time by 20-25%',
      'Developed backend features within a microservices architecture, enabling modular service development and scalable system design',
    ],
    technologies: ['Node.js', 'Express', 'Redis', 'JWT', 'Microservices'],
  },
  {
    company: 'Telus Digital',
    position: 'Software Development Engineer',
    location: 'Noida, Uttar Pradesh',
    duration: 'April 2023 - Nov 2024',
    description: [
      'Led frontend modernization using React, Redux, and TypeScript, improving scalability and maintainability',
      'Developed and standardized 30+ reusable UI components, reducing feature development effort by ~25%',
      'Optimized API integration and state management, reducing unnecessary re-renders by 20%',
      'Designed and maintained CI/CD pipelines using GitHub Actions, improving deployment reliability',
      'Conducted code reviews across 15+ pull requests per sprint, improving code quality',
      'Improved application reliability by implementing Jest-based unit testing, increasing test coverage from ~40% to ~70%',
    ],
    technologies: ['React', 'Redux', 'TypeScript', 'GitHub Actions', 'Jest'],
  },
  {
    company: 'Telus Digital',
    position: 'Associate Software Engineer',
    location: 'Noida, Uttar Pradesh',
    duration: 'May 2022 - April 2023',
    description: [
      'Developed frontend features using React and JavaScript across 5+ product modules',
      'Integrated backend APIs and implemented robust error handling and loading states',
      'Refactored legacy UI components, improving rendering performance by ~20%',
      'Contributed to bi-weekly Agile releases, delivering 10+ production features',
    ],
    technologies: ['React', 'JavaScript', 'REST APIs', 'Agile'],
  },
];

export const projects: Project[] = [
  {
    title: 'RCA Agent',
    description:
      'Built an agentic Root Cause Analysis (RCA) application using LangChain, LangGraph, and PostgreSQL with pgvector to power semantic retrieval over historical incident reports and runbooks. The system supports context-aware investigation workflows that query logs, retrieve similar past incidents, and generate grounded operational insights while keeping database access read-only and bounded for safety.',
    technologies: ['LangChain', 'LangGraph', 'PostgreSQL', 'pgvector', 'Python', 'RAG', 'SQL', 'Agentic Workflows'],
    features: [
      'Semantic retrieval over incident reports and runbooks',
      'Tool-calling investigation workflow for log analysis',
      'Read-only SQL validation and bounded execution',
      'Context-aware RCA support for past incident matching',
    ],
    githubUrl: 'https://github.com/zakizaidi55/RCA-Agent/tree/main',
    liveUrl: '',
    icon: 'brain',
  },
  {
    title: 'AI Mock Interview Platform',
    description:
      'A full-stack AI-powered mock interview platform that conducts live, voice-based technical interviews personalized to a candidate\'s GitHub profile. Integrates the OpenAI Realtime API with WebRTC for low-latency conversations, a WebSocket pipeline to capture and persist real-time transcripts, and Llama 3.3 70B via Groq to generate structured scores and feedback. Built as a Turborepo monorepo with a PostgreSQL + Prisma backend.',
    technologies: ['React', 'Node.js', 'Express', 'OpenAI Realtime API', 'WebRTC', 'WebSocket', 'Groq', 'PostgreSQL', 'Prisma', 'Turborepo', 'TypeScript'],
    features: [
      'GitHub-personalized interview questions',
      'Real-time voice conversation via WebRTC',
      'Live WebSocket transcript capture & persistence',
      'Automated LLM-based scoring & feedback',
    ],
    githubUrl: 'https://github.com/zakizaidi55/mercor-interview',
    liveUrl: 'https://github.com/zakizaidi55/mercor-interview',
    icon: 'robot',
  },
  {
    title: 'StudyNotion - Ed-Tech Platform',
    description:
      'A scalable MERN-based ed-tech platform supporting course creation, enrollment, authentication, and secure payment workflows. Features Razorpay integration, Cloudinary media storage (30% latency reduction), and a comprehensive course rating and review system.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Razorpay', 'Cloudinary', 'Tailwind CSS'],
    features: [
      'Course creation & enrollment',
      'Secure payment gateway integration',
      'Media storage optimization',
      'Rating & review system',
    ],
    githubUrl: 'https://github.com/zakizaidi55/studyNotion',
    liveUrl: 'https://study-notion-frontend-sepia-six.vercel.app/',
    icon: 'graduation-cap',
  },
  {
    title: 'Online Compiler',
    description:
      'A browser-based multi-language online compiler using React and Monaco Editor with real-time code execution support. Supports TypeScript, Java, C, JavaScript, and PHP for smooth code execution across multiple programming languages.',
    technologies: ['React', 'Monaco Editor', 'TypeScript', 'Java', 'C', 'JavaScript', 'PHP'],
    features: [
      'Multi-language support',
      'Real-time code execution',
      'Monaco Editor integration',
      'Browser-based IDE',
    ],
    githubUrl: 'https://github.com/zakizaidi55/onlineCompiler',
    liveUrl: 'https://online-compiler-nine.vercel.app/',
    icon: 'terminal',
  },
];

export const education: Education[] = [
  {
    degree: 'Master of Computer Application (M.C.A)',
    institution: 'S.D.C.M.S Muzaffarnagar, Uttar Pradesh',
    duration: '2020 - 2022',
    cgpa: '8.6',
  },
  {
    degree: "Bachelor's in Computer Application (B.C.A)",
    institution: 'S.D.C.M.S Muzaffarnagar, Uttar Pradesh',
    duration: '2017 - 2020',
    cgpa: '7.5',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming Languages',
    icon: 'fa-code',
    skills: [
      { name: 'JavaScript', icon: 'fab fa-js-square' },
      { name: 'TypeScript', icon: 'fab fa-js-square' },
      { name: 'Java', icon: 'fab fa-java' },
      { name: 'C/C++', icon: 'fas fa-code' },
    ],
  },
  {
    name: 'Frameworks & Technologies',
    icon: 'fa-layer-group',
    skills: [
      { name: 'Node.js', icon: 'fab fa-node-js' },
      { name: 'Express.js', icon: 'fab fa-node-js' },
      { name: 'React.js', icon: 'fab fa-react' },
      { name: 'Next.js', icon: 'fab fa-react' },
      { name: 'Redux', icon: 'fab fa-react' },
      { name: 'Redis', icon: 'fas fa-database' },
      { name: 'Tailwind CSS', icon: 'fab fa-css3-alt' },
      { name: 'Jest', icon: 'fas fa-vial' },
    ],
  },
  {
    name: 'Databases',
    icon: 'fa-database',
    skills: [
      { name: 'MongoDB', icon: 'fas fa-leaf' },
      { name: 'PostgreSQL', icon: 'fas fa-database' },
    ],
  },
  {
    name: 'Tools & DevOps',
    icon: 'fa-tools',
    skills: [
      { name: 'Git', icon: 'fab fa-git-alt' },
      { name: 'GitHub Actions', icon: 'fab fa-github' },
      { name: 'Docker', icon: 'fab fa-docker' },
      { name: 'AWS EC2', icon: 'fab fa-aws' },
      { name: 'Postman', icon: 'fas fa-paper-plane' },
      { name: 'JIRA', icon: 'fab fa-jira' },
    ],
  },
  {
    name: 'AI & Generative AI',
    icon: 'fa-microchip',
    skills: [
      { name: 'OpenAI Realtime API', icon: 'fas fa-robot' },
      { name: 'OpenAI APIs', icon: 'fas fa-robot' },
      { name: 'Groq API', icon: 'fas fa-bolt' },
      { name: 'LLM Integration', icon: 'fas fa-brain' },
      { name: 'AI Application Development', icon: 'fas fa-microchip' },
      { name: 'AI-Assisted Development', icon: 'fas fa-magic' },
    ],
  },
  {
    name: 'Core Competencies',
    icon: 'fa-brain',
    skills: [
      { name: 'REST API Design', icon: 'fas fa-project-diagram' },
      { name: 'Authentication & Authorization', icon: 'fas fa-lock' },
      { name: 'System Design', icon: 'fas fa-sitemap' },
      { name: 'Low-Level Design (LLD)', icon: 'fas fa-cubes' },
      { name: 'Performance Optimization', icon: 'fas fa-tachometer-alt' },
      { name: 'Agile & Scrum', icon: 'fas fa-sync-alt' },
    ],
  },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
