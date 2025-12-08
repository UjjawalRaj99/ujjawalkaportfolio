export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'languages';
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: 'frontend' | 'fullstack' | '3d' | 'mobile';
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  duration: string;
  description: string;
}

export const personalInfo = {
  name: 'Ujjawal Raj',
  title: 'Full-Stack Developer',
  subtitle: 'Building digital experiences that push boundaries',
  email: 'ujjawal@example.com',
  location: 'San Francisco, CA',
  bio: `I'm a passionate full-stack developer with a love for creating immersive digital experiences. 
  With expertise in modern web technologies and 3D graphics, I bring ideas to life through clean code 
  and stunning visuals. When I'm not coding, you'll find me exploring new technologies, 
  contributing to open-source projects, or attending tech meetups.`,
  social: {
    github: 'https://github.com/ujjawalraj',
    linkedin: 'https://linkedin.com/in/ujjawalraj',
    twitter: 'https://twitter.com/ujjawalraj',
  },
};

export const skills: Skill[] = [
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'languages' },
  { name: 'Next.js', level: 88, category: 'frontend' },
  { name: 'Three.js', level: 82, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Python', level: 78, category: 'languages' },
  { name: 'PostgreSQL', level: 80, category: 'backend' },
  { name: 'GraphQL', level: 75, category: 'backend' },
  { name: 'Docker', level: 72, category: 'tools' },
  { name: 'AWS', level: 70, category: 'tools' },
  { name: 'Tailwind CSS', level: 92, category: 'frontend' },
  { name: 'Git', level: 88, category: 'tools' },
];

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'TechNova Inc.',
    role: 'Senior Full-Stack Developer',
    duration: '2 years',
    startDate: 'Jan 2022',
    endDate: 'Present',
    description: [
      'Led development of a real-time collaborative platform serving 50K+ users',
      'Architected microservices infrastructure reducing latency by 40%',
      'Mentored junior developers and established coding standards',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
  },
  {
    id: '2',
    company: 'Digital Dynamics',
    role: 'Frontend Developer',
    duration: '1.5 years',
    startDate: 'Jul 2020',
    endDate: 'Dec 2021',
    description: [
      'Built interactive 3D product configurators using Three.js',
      'Developed responsive e-commerce platform with 99.9% uptime',
      'Implemented A/B testing framework improving conversion by 25%',
    ],
    technologies: ['React', 'Three.js', 'TypeScript', 'GraphQL'],
  },
  {
    id: '3',
    company: 'StartupXYZ',
    role: 'Junior Developer',
    duration: '1 year',
    startDate: 'Jun 2019',
    endDate: 'Jun 2020',
    description: [
      'Developed RESTful APIs for mobile application',
      'Created automated testing suite with 90% code coverage',
      'Collaborated with design team on UI/UX improvements',
    ],
    technologies: ['JavaScript', 'Python', 'MongoDB', 'React Native'],
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'NeuroFlow AI',
    description: 'AI-powered workflow automation platform with real-time analytics',
    longDescription: 'A comprehensive AI-powered platform that automates complex business workflows using machine learning. Features include real-time analytics dashboard, predictive modeling, and seamless integration with popular enterprise tools.',
    image: '/placeholder-project.jpg',
    technologies: ['React', 'Python', 'TensorFlow', 'PostgreSQL', 'AWS'],
    category: 'fullstack',
    liveUrl: 'https://neuroflow.demo',
    githubUrl: 'https://github.com/demo/neuroflow',
    featured: true,
  },
  {
    id: '2',
    title: 'Spatial Canvas',
    description: 'Immersive 3D design tool for architects and interior designers',
    longDescription: 'A WebGL-based 3D design application that allows architects and designers to create immersive spatial experiences. Features real-time collaboration, VR preview mode, and photorealistic rendering.',
    image: '/placeholder-project.jpg',
    technologies: ['Three.js', 'React', 'WebGL', 'Node.js', 'Socket.io'],
    category: '3d',
    liveUrl: 'https://spatialcanvas.demo',
    githubUrl: 'https://github.com/demo/spatial',
    featured: true,
  },
  {
    id: '3',
    title: 'CryptoTrack Pro',
    description: 'Real-time cryptocurrency portfolio tracker with predictive insights',
    longDescription: 'Advanced cryptocurrency portfolio management application with real-time price tracking, AI-powered price predictions, and comprehensive analytics. Supports 500+ cryptocurrencies with instant notifications.',
    image: '/placeholder-project.jpg',
    technologies: ['Next.js', 'TypeScript', 'GraphQL', 'Redis', 'Docker'],
    category: 'fullstack',
    liveUrl: 'https://cryptotrack.demo',
    githubUrl: 'https://github.com/demo/cryptotrack',
    featured: true,
  },
];

export const education: Education[] = [
  {
    institution: 'Stanford University',
    degree: 'Master of Science',
    field: 'Computer Science',
    duration: '2017 - 2019',
    description: 'Specialized in Machine Learning and Computer Graphics. Thesis on real-time 3D rendering optimization.',
  },
  {
    institution: 'UC Berkeley',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    duration: '2013 - 2017',
    description: 'Dean\'s List. Active member of ACM and HackBerkeley. Completed senior capstone on distributed systems.',
  },
];
