export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  category: string;
  description: string;
  skills: string[];
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  accentColor: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Programming' | 'Web Dev' | 'Cloud & Tools' | 'Workshops';
  skills: string[];
  credentialUrl: string;
  isPlaceholder?: boolean;
}

export const PERSONAL_INFO = {
  name: 'MUHAMMED ALIM MP',
  shortName: 'Alim',
  title: 'Computer Science & Engineering Student',
  college: 'Amal Jyothi College of Engineering, Kanjirappally, Kerala, India',
  shortCollege: 'Amal Jyothi College of Engineering, Kanjirappally',
  availability: 'Open to Internships & Collaborations',
  philosophy: 'Learn. Build. Experiment. Improve. Repeat.',
  email: 'alim.mp@example.com', // Replace with your actual email
  github: 'https://github.com/yourusername', // Replace with your GitHub URL
  linkedin: 'https://linkedin.com/in/yourusername', // Replace with your LinkedIn URL
  instagram: 'https://instagram.com/yourusername', // Replace with your Instagram URL
  resumeUrl: '#contact', // Replace with actual /resume.pdf when ready
  rotatingRoles: [
    'Computer Science Student',
    'Aspiring Software Developer',
    'Creative Problem Solver',
    'Technology Enthusiast',
    'Future Software Engineer',
  ],
  heroDescription:
    "I'm a Computer Science and Engineering student at Amal Jyothi College of Engineering, Kanjirappally, passionate about technology, programming, software development, and building innovative digital experiences. I enjoy exploring new technologies, learning continuously, and transforming ideas into practical solutions.",
  aboutDescription:
    "I'm Muhammed Alim MP, a Computer Science and Engineering student who is enthusiastic about exploring the world of technology. My interests include programming, web development, software engineering, and emerging technologies. I believe in continuous learning, creativity, and building solutions that make a difference.",
};

export const ABOUT_SUBSECTIONS = [
  {
    id: 'background',
    title: 'My Background',
    content:
      'Rooted in curiosity and a drive to understand how software systems work under the hood, I started exploring programming and digital problem-solving early in my academic journey.',
  },
  {
    id: 'education',
    title: 'My Education',
    content:
      'Currently pursuing B.Tech in Computer Science and Engineering at Amal Jyothi College of Engineering, Kanjirappally, building a strong foundation in algorithms, data structures, and software engineering.',
  },
  {
    id: 'interests',
    title: 'My Interests',
    content:
      'Passionate about full-stack web development, modern UI/UX engineering, interactive motion design, and exploring emerging technologies.',
  },
  {
    id: 'goals',
    title: 'My Goals',
    content:
      'Aiming to become a versatile software engineer capable of architecting scalable applications, contributing to impactful open-source or product teams, and solving real-world problems.',
  },
  {
    id: 'journey',
    title: 'My Learning Journey',
    content:
      'Every project is a laboratory. I learn by building, experimenting with new frameworks, debugging challenges, and iterating toward cleaner, faster, and more thoughtful software.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Software Engineering Intern (Placeholder)',
    organization: 'Organization / Tech Company Name',
    duration: 'Month Year – Month Year',
    category: 'Internship',
    description:
      'Editable placeholder for internship experience. Add details about your responsibilities, features built, and engineering team collaboration.',
    skills: ['React', 'TypeScript', 'REST APIs', 'Git'],
    isPlaceholder: true,
  },
  {
    id: 'exp-2',
    role: 'Student Coordinator (Placeholder)',
    organization: 'Department / College Technical Cell',
    duration: 'Academic Year',
    category: 'Leadership',
    description:
      'Editable placeholder for student coordination roles—organizing technical events, managing schedules, and mentoring peers.',
    skills: ['Leadership', 'Event Management', 'Communication'],
    isPlaceholder: true,
  },
  {
    id: 'exp-3',
    role: 'Technical Team Member (Placeholder)',
    organization: 'College Tech Club / IEEE / TinkerHub',
    duration: 'Academic Year',
    category: 'Technical Team',
    description:
      'Editable placeholder for active technical club participation, contributing to workshops, hackathons, and community projects.',
    skills: ['Web Development', 'Problem Solving', 'Teamwork'],
    isPlaceholder: true,
  },
  {
    id: 'exp-4',
    role: 'Workshop & Event Volunteer (Placeholder)',
    organization: 'Amal Jyothi College of Engineering',
    duration: 'Academic Year',
    category: 'Volunteer & Workshops',
    description:
      'Editable placeholder for volunteering at technical fests, coding competitions, and hands-on developer workshops.',
    skills: ['Collaboration', 'Technical Support', 'Community'],
    isPlaceholder: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    subtitle: 'Core languages & problem solving',
    skills: [
      { name: 'C', note: 'Editable' },
      { name: 'Java', note: 'Editable' },
      { name: 'Python', note: 'Editable' },
      { name: 'JavaScript', note: 'Editable' },
      { name: 'TypeScript', note: 'Editable' },
    ],
  },
  {
    title: 'Frontend Development',
    subtitle: 'Modern UI & responsive web',
    skills: [
      { name: 'HTML5', note: 'Editable' },
      { name: 'CSS3', note: 'Editable' },
      { name: 'JavaScript', note: 'Editable' },
      { name: 'React.js', note: 'Editable' },
      { name: 'Next.js', note: 'Editable' },
      { name: 'Tailwind CSS', note: 'Editable' },
    ],
  },
  {
    title: 'Backend Development',
    subtitle: 'Server-side & APIs',
    skills: [
      { name: 'Node.js', note: 'Editable' },
      { name: 'Express.js', note: 'Editable' },
      { name: 'REST APIs', note: 'Editable' },
    ],
  },
  {
    title: 'Database',
    subtitle: 'Relational & NoSQL storage',
    skills: [
      { name: 'MySQL', note: 'Editable' },
      { name: 'PostgreSQL', note: 'Editable' },
      { name: 'MongoDB', note: 'Editable' },
      { name: 'Oracle SQL', note: 'Editable' },
    ],
  },
  {
    title: 'Tools & Platforms',
    subtitle: 'Workflow, design & version control',
    skills: [
      { name: 'Git', note: 'Editable' },
      { name: 'GitHub', note: 'Editable' },
      { name: 'VS Code', note: 'Editable' },
      { name: 'Figma', note: 'Editable' },
      { name: 'Postman', note: 'Editable' },
      { name: 'Linux', note: 'Editable' },
    ],
  },
  {
    title: 'Animation & Creative Tech',
    subtitle: 'Motion & interactive 3D',
    skills: [
      { name: 'Framer Motion', note: 'Editable' },
      { name: 'GSAP', note: 'Editable' },
      { name: 'Three.js', note: 'Editable' },
      { name: 'Lottie', note: 'Editable' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'expense-tracker',
    number: '01',
    title: 'Personal Expense Tracker',
    shortDescription:
      'A web application for managing personal expenses, tracking spending, and visualizing financial activity.',
    fullDescription:
      'A modern personal finance web application designed to help users log daily expenses, categorize transactions, set monthly budgets, and gain clear visual insights into their spending habits.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
    features: [
      'Interactive spending breakdown & category filters',
      'Monthly budget tracking with visual progress',
      'Clean, responsive dashboard UI',
      'Local persistence & export-ready summaries',
    ],
    githubUrl: 'https://github.com/yourusername/expense-tracker',
    liveUrl: 'https://example.com',
    accentColor: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'attendance-system',
    number: '02',
    title: 'Student Attendance Management System',
    shortDescription:
      'A system for managing student attendance records and simplifying attendance tracking.',
    fullDescription:
      'An organized attendance management platform built to streamline daily roll calls, calculate attendance percentages automatically, and generate clear reports for students and faculty.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    features: [
      'Role-based views for faculty and students',
      'Automated attendance percentage calculation',
      'Date-wise & subject-wise filtering',
      'Fast, intuitive data entry workflow',
    ],
    githubUrl: 'https://github.com/yourusername/attendance-system',
    liveUrl: 'https://example.com',
    accentColor: 'from-violet-500/20 to-blue-500/20',
  },
  {
    id: 'personal-portfolio',
    number: '03',
    title: 'Personal Portfolio Website',
    shortDescription:
      'A responsive personal portfolio showcasing my skills, projects, and achievements.',
    fullDescription:
      'A high-craft, futuristic developer portfolio built with React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Framer Motion, Lenis smooth scrolling, and Three.js interactive particles.',
    techStack: ['React.js', 'TypeScript', 'GSAP', 'Framer Motion', 'Three.js'],
    features: [
      'Interactive 3D particle background & custom cursor',
      'GSAP ScrollTrigger & Lenis smooth scrolling',
      'Glassmorphic UI with accessible motion support',
      'Modular, easy-to-customize data architecture',
    ],
    githubUrl: 'https://github.com/yourusername/portfolio',
    liveUrl: 'https://example.com',
    accentColor: 'from-cyan-500/20 to-violet-500/20',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    category: 'Academic',
    title: 'Academic Milestone (Placeholder)',
    organization: 'Amal Jyothi College of Engineering',
    date: '2025',
    description: 'Editable placeholder for academic honors, semester ranks, or merit recognitions.',
    isPlaceholder: true,
  },
  {
    id: 'ach-2',
    category: 'Hackathon',
    title: 'Hackathon Participation (Placeholder)',
    organization: 'Inter-College / National Hackathon',
    date: '2025',
    description: 'Editable placeholder for hackathon projects, finalist placements, or team awards.',
    isPlaceholder: true,
  },
  {
    id: 'ach-3',
    category: 'Coding Competition',
    title: 'Competitive Programming (Placeholder)',
    organization: 'Coding Platform / College Contest',
    date: '2025',
    description: 'Editable placeholder for coding contest rankings or problem-solving milestones.',
    isPlaceholder: true,
  },
  {
    id: 'ach-4',
    category: 'Workshops & Events',
    title: 'Technical Event & Workshop (Placeholder)',
    organization: 'College Technical Fest',
    date: '2025',
    description: 'Editable placeholder for technical event participation, paper presentations, or awards.',
    isPlaceholder: true,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Full-Stack Web Development (Placeholder)',
    issuer: 'Issuing Organization',
    date: 'Month Year',
    category: 'Web Dev',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    credentialUrl: '#',
    isPlaceholder: true,
  },
  {
    id: 'cert-2',
    title: 'Python & Data Structures (Placeholder)',
    issuer: 'Issuing Organization',
    date: 'Month Year',
    category: 'Programming',
    skills: ['Python', 'Algorithms', 'Problem Solving'],
    credentialUrl: '#',
    isPlaceholder: true,
  },
  {
    id: 'cert-3',
    title: 'Git, GitHub & Linux Essentials (Placeholder)',
    issuer: 'Issuing Organization',
    date: 'Month Year',
    category: 'Cloud & Tools',
    skills: ['Git', 'GitHub', 'Linux'],
    credentialUrl: '#',
    isPlaceholder: true,
  },
  {
    id: 'cert-4',
    title: 'UI/UX & Modern Frontend Workshop (Placeholder)',
    issuer: 'Amal Jyothi College of Engineering',
    date: 'Month Year',
    category: 'Workshops',
    skills: ['Figma', 'Tailwind CSS', 'UI Design'],
    credentialUrl: '#',
    isPlaceholder: true,
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'edu-1',
    institution: 'Amal Jyothi College of Engineering',
    location: 'Kanjirappally, Kerala, India',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2023 – Present (Editable)',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
    ],
    activities: [
      'Active participation in technical clubs & coding sessions',
      'Hands-on software development workshops',
      'Collaborative student projects & peer learning',
    ],
  },
];

export const INTERESTS = [
  {
    title: 'Exploring Emerging Technologies',
    description: 'Keeping up with AI, cloud-native tools, and next-gen developer ecosystems.',
  },
  {
    title: 'Learning New Languages',
    description: 'Diving into new programming paradigms and expanding my technical toolkit.',
  },
  {
    title: 'Building Creative Projects',
    description: 'Turning late-night ideas into interactive web apps and experiments.',
  },
  {
    title: 'Problem-Solving',
    description: 'Breaking down complex challenges into clean, logical, and efficient solutions.',
  },
  {
    title: 'UI/UX Design',
    description: 'Crafting interfaces that feel intuitive, balanced, and visually memorable.',
  },
  {
    title: 'Technology Communities',
    description: 'Connecting with fellow developers, sharing knowledge, and growing together.',
  },
];
