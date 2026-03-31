// ============================================================
// UniPortal — Mock Data Layer
// Simulates backend API responses for demo purposes
// ============================================================
import { getCurrentUser as getAuthUser } from './auth.js';

const defaultUser = {
  id: 'u001',
  name: 'Arjun Sharma',
  email: 'arjun.sharma@iitb.ac.in',
  avatar: 'AS',
  role: 'student',
  college: 'IIT Bombay — B.Tech CSE, Year 3',
  cgpa: 8.7,
  skills: ['Python', 'Machine Learning', 'React', 'Node.js', 'SQL', 'TensorFlow'],
  aiScore: 84,
  bio: 'Passionate about AI/ML and building scalable systems. Looking for SDE/ML internships.',
};

// Dynamic currentUser — reads from auth session or falls back to default
export const currentUser = new Proxy(defaultUser, {
  get(target, prop) {
    const authUser = getAuthUser();
    if (authUser && prop in authUser) return authUser[prop];
    return target[prop];
  }
});

export const jobs = [
  {
    id: 'j001',
    company: 'Google',
    logo: '🔍',
    bgColor: '#1a1a2e',
    title: 'Software Engineering Intern',
    location: 'Hyderabad, India',
    type: 'Internship',
    duration: '3 months',
    stipend: '₹1,20,000/month',
    skills: ['C++', 'Python', 'Algorithms', 'Data Structures'],
    matchScore: 91,
    domain: 'SDE',
    posted: '2 days ago',
    deadline: 'Apr 15, 2026',
    applicants: 1240,
    featured: true,
    description: 'Work on core infrastructure and large-scale distributed systems.',
    isAcademic: false,
  },
  {
    id: 'j002',
    company: 'Microsoft',
    logo: '🪟',
    bgColor: '#0d1b2a',
    title: 'ML Engineer Intern',
    location: 'Bengaluru, India',
    type: 'Internship',
    duration: '6 months',
    stipend: '₹1,50,000/month',
    skills: ['Python', 'PyTorch', 'Machine Learning', 'Azure'],
    matchScore: 88,
    domain: 'ML/AI',
    posted: '5 days ago',
    deadline: 'Apr 20, 2026',
    applicants: 870,
    featured: true,
    description: 'Build ML models integrated into Microsoft Cloud products.',
    isAcademic: false,
  },
  {
    id: 'j003',
    company: 'Razorpay',
    logo: '💳',
    bgColor: '#12101d',
    title: 'Full Stack Developer Intern',
    location: 'Bengaluru, India (Remote)',
    type: 'Internship',
    duration: '3 months',
    stipend: '₹60,000/month',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    matchScore: 79,
    domain: 'SDE',
    posted: '1 week ago',
    deadline: 'Apr 30, 2026',
    applicants: 560,
    featured: false,
    description: 'Develop and maintain fintech features across the Razorpay stack.',
    isAcademic: false,
  },
  {
    id: 'j004',
    company: 'DRDO',
    logo: '🛡️',
    bgColor: '#0a1628',
    title: 'Research Intern — AI Systems',
    location: 'New Delhi, India',
    type: 'Research Internship',
    duration: '2 months',
    stipend: '₹25,000/month',
    skills: ['Python', 'Deep Learning', 'Computer Vision', 'TensorFlow'],
    matchScore: 85,
    domain: 'Research',
    posted: '3 days ago',
    deadline: 'May 1, 2026',
    applicants: 320,
    featured: false,
    description: 'Research on AI-driven vision systems for defense applications.',
    isAcademic: true,
  },
  {
    id: 'j005',
    company: 'Swiggy',
    logo: '🛵',
    bgColor: '#1a1000',
    title: 'Data Science Intern',
    location: 'Bengaluru, India',
    type: 'Internship',
    duration: '4 months',
    stipend: '₹80,000/month',
    skills: ['Python', 'SQL', 'Pandas', 'Machine Learning', 'PySpark'],
    matchScore: 76,
    domain: 'Data Science',
    posted: '4 days ago',
    deadline: 'Apr 25, 2026',
    applicants: 740,
    featured: false,
    description: 'Optimize delivery algorithms and customer personalization models.',
    isAcademic: false,
  },
  {
    id: 'j006',
    company: 'IITB Research',
    logo: '🏛️',
    bgColor: '#101620',
    title: 'Co-Sponsored Academic Project — NLP',
    location: 'IIT Bombay',
    type: 'Academic Project',
    duration: '6 months',
    stipend: '₹15,000/month',
    skills: ['NLP', 'Python', 'Transformers', 'BERT', 'Research'],
    matchScore: 93,
    domain: 'Research',
    posted: '1 day ago',
    deadline: 'Apr 10, 2026',
    applicants: 45,
    featured: true,
    description: 'Industry-sponsored NLP research for multilingual document understanding.',
    isAcademic: true,
  },
  {
    id: 'j007',
    company: 'Zerodha',
    logo: '📈',
    bgColor: '#0a1510',
    title: 'Backend Engineering Intern',
    location: 'Bengaluru, India',
    type: 'Internship',
    duration: '3 months',
    stipend: '₹70,000/month',
    skills: ['Go', 'Python', 'PostgreSQL', 'Redis', 'Kafka'],
    matchScore: 62,
    domain: 'SDE',
    posted: '6 days ago',
    deadline: 'May 5, 2026',
    applicants: 450,
    featured: false,
    description: 'Scale low-latency trading systems and APIs.',
    isAcademic: false,
  },
  {
    id: 'j008',
    company: 'Adobe',
    logo: '🎨',
    bgColor: '#1a0a0a',
    title: 'Computer Vision Intern',
    location: 'Noida, India',
    type: 'Internship',
    duration: '4 months',
    stipend: '₹1,00,000/month',
    skills: ['Python', 'OpenCV', 'PyTorch', 'Computer Vision', 'GANs'],
    matchScore: 71,
    domain: 'ML/AI',
    posted: '1 week ago',
    deadline: 'Apr 18, 2026',
    applicants: 680,
    featured: false,
    description: 'Build generative AI features for Adobe Creative Cloud.',
    isAcademic: false,
  },
];

export const applications = [
  { id: 'a001', company: 'Google', role: 'SDE Intern', status: 'interview', deadline: 'Apr 15', logo: '🔍', priority: 'high' },
  { id: 'a002', company: 'Microsoft', role: 'ML Intern', status: 'screening', deadline: 'Apr 20', logo: '🪟', priority: 'high' },
  { id: 'a003', company: 'Razorpay', role: 'Full Stack Intern', status: 'applied', deadline: 'Apr 30', logo: '💳', priority: 'medium' },
  { id: 'a004', company: 'IITB Research', role: 'NLP Project', status: 'offer', deadline: 'Apr 10', logo: '🏛️', priority: 'high' },
  { id: 'a005', company: 'Adobe', role: 'CV Intern', status: 'applied', deadline: 'Apr 18', logo: '🎨', priority: 'low' },
  { id: 'a006', company: 'DRDO', role: 'AI Research Intern', status: 'screening', deadline: 'May 1', logo: '🛡️', priority: 'medium' },
];

export const projects = [
  {
    id: 'p001',
    title: 'AI-Powered Traffic Management System',
    org: 'IIT Bombay × Siemens India',
    type: 'Academic Project',
    status: 'completed',
    verified: true,
    hash: 'a3f4b2c1d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a',
    year: '2025',
    techStack: ['Python', 'TensorFlow', 'OpenCV', 'React', 'PostgreSQL'],
    members: [
      { name: 'Arjun Sharma', avatar: 'AS', contribution: 38, tasks: 'ML Model, Backend' },
      { name: 'Priya Patel', avatar: 'PP', contribution: 28, tasks: 'Frontend, UI/UX' },
      { name: 'Rohit Kumar', avatar: 'RK', contribution: 20, tasks: 'Data Pipeline' },
      { name: 'Sneha Gupta', avatar: 'SG', contribution: 14, tasks: 'Testing, Docs' },
    ],
    description: 'Real-time adaptive traffic signal optimization using CV and RL.',
    githubCommits: 342,
    stars: 87,
    blockchainTx: '0x7f3a...b8e1',
  },
  {
    id: 'p002',
    title: 'Federated Learning for Healthcare',
    org: 'IIT Bombay × Tata 1mg',
    type: 'Co-sponsored Research',
    status: 'ongoing',
    verified: true,
    hash: 'c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
    year: '2026',
    techStack: ['Python', 'PyTorch', 'Flower FL', 'Docker', 'FastAPI'],
    members: [
      { name: 'Arjun Sharma', avatar: 'AS', contribution: 45, tasks: 'FL Architecture, Training' },
      { name: 'Meera Nair', avatar: 'MN', contribution: 35, tasks: 'Data Preprocessing' },
      { name: 'Karthik R.', avatar: 'KR', contribution: 20, tasks: 'Evaluation, Reports' },
    ],
    description: 'Privacy-preserving ML for medical diagnosis across distributed hospitals.',
    githubCommits: 178,
    stars: 124,
    blockchainTx: '0x2a9c...f4d7',
  },
  {
    id: 'p003',
    title: 'Smart Campus IoT Dashboard',
    org: 'IIT Bombay Internal Project',
    type: 'Academic Project',
    status: 'completed',
    verified: false,
    hash: 'e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
    year: '2024',
    techStack: ['React', 'Node.js', 'MQTT', 'InfluxDB', 'Grafana'],
    members: [
      { name: 'Arjun Sharma', avatar: 'AS', contribution: 55, tasks: 'Backend, APIs' },
      { name: 'Ananya Iyer', avatar: 'AI', contribution: 45, tasks: 'Frontend Dashboard' },
    ],
    description: 'Energy monitoring and automation for campus infrastructure using IoT.',
    githubCommits: 215,
    stars: 43,
    blockchainTx: null,
  },
];

export const mentors = [
  {
    id: 'm001',
    name: 'Dr. Ananya Krishnan',
    avatar: '👩‍🔬',
    avatarBg: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
    title: 'Principal Researcher, Google DeepMind',
    domain: 'Machine Learning, NLP',
    rating: 4.9,
    reviews: 127,
    projects: 34,
    mentees: 89,
    availability: 'Available',
    expertise: ['LLMs', 'Transformers', 'RL', 'NLP'],
    company: 'Google',
    fee: 'Free to IIT students',
  },
  {
    id: 'm002',
    name: 'Vikram Bose',
    avatar: '👨‍💻',
    avatarBg: 'linear-gradient(135deg,#0ea5e9,#2dd4bf)',
    title: 'VP Engineering, Razorpay',
    domain: 'SDE, System Design',
    rating: 4.8,
    reviews: 93,
    projects: 22,
    mentees: 65,
    availability: 'Busy',
    expertise: ['System Design', 'Go', 'Distributed Systems', 'FinTech'],
    company: 'Razorpay',
    fee: '₹500/session',
  },
  {
    id: 'm003',
    name: 'Prof. Rajesh Nair',
    avatar: '👨‍🏫',
    avatarBg: 'linear-gradient(135deg,#f59e0b,#f43f5e)',
    title: 'Professor CS, IIT Bombay',
    domain: 'Algorithms, Competitive Programming',
    rating: 4.95,
    reviews: 210,
    projects: 56,
    mentees: 180,
    availability: 'Available',
    expertise: ['Algorithms', 'Graph Theory', 'AI Research', 'Competitive Programming'],
    company: 'IIT Bombay',
    fee: 'Free',
  },
  {
    id: 'm004',
    name: 'Shreya Mehta',
    avatar: '👩‍💼',
    avatarBg: 'linear-gradient(135deg,#10b981,#059669)',
    title: 'Senior Product Manager, Microsoft',
    domain: 'Product Management, Strategy',
    rating: 4.7,
    reviews: 74,
    projects: 15,
    mentees: 42,
    availability: 'Available',
    expertise: ['Product Strategy', 'Agile', 'UX', 'Growth'],
    company: 'Microsoft',
    fee: '₹300/session',
  },
  {
    id: 'm005',
    name: 'Aditya Singh',
    avatar: '👨‍🎨',
    avatarBg: 'linear-gradient(135deg,#f43f5e,#ec4899)',
    title: 'Design Lead, Adobe',
    domain: 'UI/UX, Creative AI',
    rating: 4.85,
    reviews: 58,
    projects: 28,
    mentees: 37,
    availability: 'Available',
    expertise: ['Figma', 'Design Systems', 'GenAI Art', 'UX Research'],
    company: 'Adobe',
    fee: '₹400/session',
  },
  {
    id: 'm006',
    name: 'Deepa Vasudev',
    avatar: '👩‍🏭',
    avatarBg: 'linear-gradient(135deg,#8b5cf6,#a855f7)',
    title: 'Data Science Director, Swiggy',
    domain: 'Data Science, Analytics',
    rating: 4.75,
    reviews: 86,
    projects: 19,
    mentees: 54,
    availability: 'Busy',
    expertise: ['PySpark', 'A/B Testing', 'Causal Inference', 'MLOps'],
    company: 'Swiggy',
    fee: 'Free to IIT students',
  },
];

export const skillProfile = {
  current: {
    'Python':        92,
    'Machine Learning': 78,
    'React/Frontend': 72,
    'Data Structures': 85,
    'SQL/Databases':  68,
    'System Design':  55,
    'DevOps/Cloud':   40,
    'NLP/GenAI':      65,
  },
  target: {
    'Python':        95,
    'Machine Learning': 90,
    'React/Frontend': 75,
    'Data Structures': 90,
    'SQL/Databases':  80,
    'System Design':  80,
    'DevOps/Cloud':   70,
    'NLP/GenAI':      85,
  },
  roadmap: [
    { skill: 'System Design', gap: 25, courses: ['Grokking System Design', 'ByteByteGo'], priority: 'high' },
    { skill: 'DevOps/Cloud', gap: 30, courses: ['AWS Solutions Architect', 'Docker for Developers'], priority: 'high' },
    { skill: 'NLP/GenAI', gap: 20, courses: ['Hugging Face Course', 'LangChain Bootcamp'], priority: 'medium' },
    { skill: 'SQL/Databases', gap: 12, courses: ['Postgres Advanced', 'MongoDB Complete Guide'], priority: 'low' },
  ],
};

export const recruiterApplicants = [
  { id: 'r001', name: 'Arjun Sharma', college: 'IIT Bombay — CSE', score: 91, skills: ['Python', 'ML', 'React'], verified: true, status: 'interview', avatar: 'AS' },
  { id: 'r002', name: 'Priya Mehta', college: 'IIT Delhi — B.Tech AI', score: 87, skills: ['Python', 'TensorFlow', 'NLP'], verified: true, status: 'screening', avatar: 'PM' },
  { id: 'r003', name: 'Rohan Gupta', college: 'BITS Pilani — CSE', score: 84, skills: ['React', 'Node', 'AWS'], verified: true, status: 'interview', avatar: 'RG' },
  { id: 'r004', name: 'Anjali Iyer', college: 'NIT Trichy — IT', score: 79, skills: ['Java', 'Spring', 'SQL'], verified: false, status: 'applied', avatar: 'AI' },
  { id: 'r005', name: 'Karan Bhatia', college: 'IIT Madras — CS', score: 76, skills: ['Go', 'Docker', 'Kubernetes'], verified: true, status: 'applied', avatar: 'KB' },
  { id: 'r006', name: 'Swati Pillai', college: 'IIIT Hyderabad — SE', score: 73, skills: ['Python', 'Data Science', 'SQL'], verified: false, status: 'applied', avatar: 'SP' },
];

export const notifications = [
  { id: 'n001', text: 'Google shortlisted you for SDE Intern Interview! 🎉', time: '2 min ago', unread: true, icon: '🔍' },
  { id: 'n002', text: 'Your portfolio project was verified on blockchain', time: '1 hr ago', unread: true, icon: '✅' },
  { id: 'n003', text: 'Dr. Ananya Krishnan accepted your mentorship request', time: '3 hrs ago', unread: true, icon: '🤝' },
  { id: 'n004', text: 'New opportunity match: IITB Research NLP (93% match)', time: '5 hrs ago', unread: false, icon: '✨' },
  { id: 'n005', text: 'Skill Gap Report updated — DevOps skills recommended', time: '1 day ago', unread: false, icon: '📊' },
];

// NLP Skill Extractor Simulation
export function extractSkillsFromResume(text) {
  const skillKeywords = [
    'Python', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue', 'Node.js',
    'Java', 'C++', 'Go', 'Rust', 'SQL', 'MongoDB', 'PostgreSQL', 'Redis',
    'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'TensorFlow',
    'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'Transformers', 'BERT',
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'CI/CD', 'Git',
    'System Design', 'Algorithms', 'Data Structures', 'REST API', 'GraphQL',
    'Agile', 'Scrum', 'Figma', 'Tableau', 'Power BI',
  ];
  const found = skillKeywords.filter(sk =>
    text.toLowerCase().includes(sk.toLowerCase())
  );
  return found.length > 0 ? found : ['Python', 'Machine Learning', 'React', 'SQL'];
}

export function computeMatchScore(resumeSkills, jobSkills) {
  const jobSkillsLower = jobSkills.map(s => s.toLowerCase());
  const matched = resumeSkills.filter(s => jobSkillsLower.includes(s.toLowerCase()));
  const base = Math.round((matched.length / jobSkills.length) * 100);
  return Math.min(99, Math.max(20, base + Math.floor(Math.random() * 10)));
}

// Blockchain hash simulation
export function generateBlockchainHash(projectData) {
  const str = JSON.stringify(projectData) + Date.now();
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0');
  return `0x${hex}${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;
}
