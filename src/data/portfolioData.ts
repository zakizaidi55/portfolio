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
  summary: `Software Engineer with 4 years of experience building scalable full-stack applications and backend services using Node.js, React, TypeScript, and microservices architecture.`,
  location: 'Bangalore, Karnataka, India',
};

export const typewriterTexts = [
  'Software Engineer',
  'Full-Stack Developer',
  'React Specialist',
  'Node.js Expert',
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
    position: 'Senior Associate-II, SDE',
    location: 'Bangalore, Karnataka',
    duration: 'Nov 2024 - Present',
    description: [
      'Built and enhanced enterprise internal admin dashboard modules for system monitoring, user management, and RBAC configuration',
      'Designed and developed scalable RESTful APIs using Node.js and Express for policy management, user onboarding, and access control',
      'Implemented fine-grained RBAC authorization system with dynamic role-permission mapping',
      'Implemented JWT-based authentication and OTP login workflows, strengthening API security',
      'Implemented Redis-based session caching to reduce database load and improve API response latency by ~30%',
      'Improved dashboard performance using lazy loading, reducing initial page load time by 20-25%',
      'Developed backend features within a microservices architecture',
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
    name: 'Core Competencies',
    icon: 'fa-brain',
    fullWidth: true,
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
