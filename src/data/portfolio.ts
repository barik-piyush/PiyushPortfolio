export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface InterestDomain {
  id: 'cybersecurity' | 'defence' | 'ai' | 'geopolitics' | 'software';
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  topics: string[];
  accentColor: string;
}

export interface ProjectPlaceholderLinks {
  githubUrl: string | null;
  liveDemoUrl: string | null;
  screenshotsNote: string;
}

export interface ProjectItem {
  id: 'drishti' | 'fccps';
  index: string;
  name: string;
  fullName: string;
  status: string;
  tagline: string;
  description: string;
  capabilities: string[];
  stack: string[];
  placeholders: ProjectPlaceholderLinks;
}

export interface SkillGroup {
  id: string;
  label: string;
  category: string;
  note?: string;
  items: string[];
}

export interface ExperienceItem {
  index: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  responsibilities: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  category: 'Leadership' | 'Certification';
  detail?: string;
}

export interface SeminarItem {
  title: string;
  conductor: string;
  format: string;
}

export interface GeopoliticsTopic {
  id: string;
  title: string;
  regionLabel: string;
  coordinates: string;
  summary: string;
  focusPoints: string[];
}

/**
 * Editable Portfolio Configuration
 * --------------------------------
 * Update placeholder values (e.g., GitHub URL, project links, screenshots)
 * directly in this file without touching UI components.
 */
export const PORTFOLIO_CONFIG = {
  identity: {
    name: 'Piyush Barik',
    upperName: 'PIYUSH BARIK',
    monogram: 'PB.',
    heroHeadline: [
      'Exploring Technology.',
      'Understanding Complexity.',
      'Building What Matters.',
    ],
    heroSubtitle:
      'Cybersecurity  |  Defence Technology  |  Geopolitics',
    heroSupporting:
      'Driven by curiosity, shaped by technology, and inspired by the challenges that define our digital and strategic world.',
    positioningTags: [
      'Technology Enthusiast',
      'Cybersecurity Explorer',
      'Full-Stack Developer',
      'Defence Technology Enthusiast',
      'Geopolitics Observer',
    ],
    location: 'Bhubaneswar, Odisha, India',
    resumePath: '/Piyush_Barik_Resume.pdf',
    resumeFileName: 'Piyush_Barik_Resume.pdf',
  },

  contact: {
    heading: "Let's Connect.",
    supporting:
      'Interested in technology, cybersecurity, emerging innovations, or meaningful collaborations? Let’s connect.',
    email: 'connectbarikpiyush@gmail.com',
    phone: '9078442147',
    phoneHref: 'tel:+919078442147',
    linkedinLabel: 'Piyush Barik',
    linkedinUrl: 'https://www.linkedin.com/in/piyush-barik-753b84383',
    instagramLabel: '@pbrk0x',
    instagramUrl: 'https://www.instagram.com/pbrk0x?bqrl=Mm1ucXNsbHZrcWh4',
    githubUrl: 'https://github.com/barik-piyush' as string | null,
    githubPlaceholderNote:
      'GitHub profile URL pending — set PORTFOLIO_CONFIG.contact.githubUrl in src/data/portfolio.ts.',
  },

  footer: {
    quote: 'Curiosity drives discovery. Technology creates possibilities.',
    copyright: '© 2026 Piyush Barik. All Rights Reserved.',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Interests', href: '#interests', sectionId: 'interests' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Insights', href: '#insights', sectionId: 'insights' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const ABOUT_CONTENT = {
  title: 'Beyond the Code.',
  paragraphs: [
    'I am Piyush Barik, an MCA student and technology enthusiast with a growing focus on cybersecurity, software development, and emerging defence technologies.',
    'My journey began with computer applications and gradually evolved into an interest in understanding how complex technological systems work, how digital infrastructures can be secured, and how technology shapes national security and global affairs.',
    'I enjoy exploring the intersection of software engineering, artificial intelligence, cybersecurity, defence innovation, and geopolitics.',
    'For me, technology is not just about writing code. It is about understanding problems, connecting ideas, and developing solutions that have real-world relevance.',
  ],
  highlights: [
    { label: 'Current Focus', value: 'MCA (2026–2028) · Regional College of Management' },
    { label: 'Foundation', value: 'BCA (2026) · Rajdhani Degree College, Bhubaneswar' },
    { label: 'Exploration Axis', value: 'Cybersecurity · Defence Tech · Full-Stack' },
    { label: 'Strategic Lens', value: 'AI Systems & Global Geopolitics' },
  ],
};

export const INTEREST_DOMAINS: InterestDomain[] = [
  {
    id: 'cybersecurity',
    code: '01 / SEC',
    title: 'Cybersecurity',
    subtitle: 'Resilient digital systems & security architecture',
    summary:
      'Exploring how modern software, networks, and access boundaries are protected against evolving threats through secure engineering practices.',
    topics: [
      'Information Security',
      'Network Security',
      'Application Security',
      'Secure Software Development',
      'Authentication and Access Control',
      'Digital Infrastructure Security',
    ],
    accentColor: '#43D9FF',
  },
  {
    id: 'defence',
    code: '02 / DEF',
    title: 'Defence Technology',
    subtitle: 'Situational awareness & indigenous innovation',
    summary:
      'Studying how intelligent software, sensor fusion, and modern engineering strengthen situational awareness and technological self-reliance.',
    topics: [
      'Defence Innovation',
      'Intelligence Systems',
      'Situational Awareness',
      'AI in Defence',
      'Military Technology',
      'Indigenous Technology Development',
    ],
    accentColor: '#1677FF',
  },
  {
    id: 'geopolitics',
    code: '03 / GEO',
    title: 'Geopolitics & International Affairs',
    subtitle: 'Strategic dynamics & global security',
    summary:
      'Following international relations, power shifts, and how technological leadership increasingly intersects with national and global security.',
    topics: [
      'International Relations',
      'Global Power Dynamics',
      'Strategic Affairs',
      "India's Foreign Policy",
      'Geopolitical Developments',
      'Global Security',
    ],
    accentColor: '#7FB5FF',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drishti',
    index: 'PROJECT 01',
    name: 'DRISHTI',
    fullName: 'Defence Review & Intelligence System for Holistic Threat Interpretation',
    status: 'Ongoing',
    tagline: 'See Beyond the Threat.',
    description:
      'DRISHTI is an AI-powered defence intelligence and threat analysis platform designed to help authorised users organise, interpret, and assess multi-source intelligence information through a unified interface.',
    capabilities: [
      'Multi-source intelligence management',
      'Source credibility assessment',
      'Admiralty Rating System',
      'Threat-level classification',
      'Geospatial intelligence visualization',
      'Intelligence dashboards',
      'AI-assisted information analysis',
      'Decision-support workflows',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'MongoDB',
      'Machine Learning',
      'MapLibre',
    ],
    placeholders: {
      // PLACEHOLDER: Add DRISHTI repository URL when ready
      githubUrl: null,
      // PLACEHOLDER: Add DRISHTI live deployment URL when ready
      liveDemoUrl: null,
      screenshotsNote:
        'Conceptual demonstration interface shown above using synthetic sample data. Supply verified screenshots in src/assets/ when ready.',
    },
  },
  {
    id: 'fccps',
    index: 'PROJECT 02',
    name: 'FCCPS',
    fullName: 'Financial Customer Churn Prediction System',
    status: 'Completed',
    tagline: 'Predictive Retention Intelligence for Financial Services.',
    description:
      'An interactive financial customer analytics platform designed to predict customer churn using machine learning and visualize customer insights through a comprehensive dashboard.',
    capabilities: [
      'Customer analytics dashboard',
      'Admin and user interfaces',
      'JWT authentication',
      'Role-based access',
      'Machine-learning-based churn prediction',
      'Data visualization',
      'Backend REST API integration',
    ],
    stack: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Python',
      'Recharts',
    ],
    placeholders: {
      // PLACEHOLDER: Add FCCPS repository URL when ready
      githubUrl: null,
      // PLACEHOLDER: Add FCCPS live deployment URL when ready
      liveDemoUrl: null,
      screenshotsNote:
        'Interactive analytics mockup shown using representative sample metrics. Supply live deployment screenshots in src/assets/ when ready.',
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    label: '01',
    category: 'Frontend Engineering',
    items: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript ES6+', 'React.js'],
  },
  {
    id: 'backend',
    label: '02',
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST API Integration'],
  },
  {
    id: 'programming',
    label: '03',
    category: 'Programming Languages',
    items: ['Python', 'Java'],
  },
  {
    id: 'databases',
    label: '04',
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'pgAdmin'],
  },
  {
    id: 'tools',
    label: '05',
    category: 'Developer & AI Tools',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Postman',
      'GitHub Copilot',
      'Claude',
      'Google Antigravity',
      'OpenAI Codex',
    ],
  },
  {
    id: 'developing',
    label: '06',
    category: 'Developing Foundations',
    note: 'Areas of active exploration and continuous study',
    items: [
      'Cybersecurity Fundamentals',
      'Applied Machine Learning',
      'Authentication & Access Control',
      'Geospatial Data Interfaces',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: 'EXPERIENCE 02',
    role: 'MERN Developer Intern',
    organization: 'Sparkradix',
    period: 'September 2025 – January 2026',
    type: 'Software Engineering Internship',
    responsibilities: [
      'Developed responsive user interfaces for e-commerce web applications using React.js.',
      'Implemented reusable UI components and interactive frontend features.',
      'Worked on product listings, shopping cart, and checkout interfaces.',
      'Applied modern CSS and frontend development practices to improve usability.',
    ],
  },
  {
    index: 'EXPERIENCE 01',
    role: 'CRM L1 Escalation Associate',
    organization: 'Swiggy',
    period: 'Operations & Escalation Resolution',
    type: 'Customer Operations',
    responsibilities: [
      'Managed high-priority customer escalations and resolved complex service issues.',
      'Maintained accurate records and communicated effectively with cross-functional teams.',
    ],
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: '2026–2028',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Regional College of Management, Bhubaneswar',
    location: 'Bhubaneswar, Odisha',
    status: 'Currently Pursuing',
  },
  {
    period: '2023–2026',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Rajdhani Degree College, Bhubaneswar',
    location: 'Bhubaneswar, Odisha',
    status: 'Graduated 2026',
  },
  {
    period: '2021–2023',
    degree: 'Higher Secondary School',
    institution: 'Aspire Science HS, Bhubaneswar',
    location: 'Bhubaneswar, Odisha',
    status: 'Completed',
  },
  {
    period: '2021',
    degree: 'Secondary School',
    institution: 'SSVM, Ghatikia, Bhubaneswar',
    location: 'Bhubaneswar, Odisha',
    status: 'Completed',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    role: 'Senior Coordinator',
    organization: 'National Cadet Corps (NCC)',
    period: '2024–2026',
    category: 'Leadership',
  },
  {
    role: 'Kendrapara District Ambassador',
    organization: 'Project Point Organization',
    period: '2024–2025',
    category: 'Leadership',
  },
  {
    role: 'Captain Rover',
    organization: 'Bharat Scouts and Guides',
    period: '2021–2023',
    category: 'Leadership',
  },
  {
    role: "NCC 'B' Certificate",
    organization: 'National Cadet Corps',
    period: 'Certification',
    category: 'Certification',
  },
  {
    role: 'Advanced Leadership Camp (ALC)',
    organization: 'National Camp',
    period: 'Leadership Training',
    category: 'Certification',
    detail: 'Participated in National Camp with preparation for SSB training.',
  },
];

export const SEMINARS_AND_WORKSHOPS: SeminarItem[] = [
  {
    title: 'Classroom to Cubicle',
    conductor: 'Conducted by Mr. Avinash Samal',
    format: '1-Day Seminar',
  },
  {
    title: 'Drone and Rocket Technology',
    conductor: 'Conducted by Mr. Ankit Ku',
    format: '1-Day Workshop',
  },
  {
    title:
      'National Seminar on Application of Technology in Imparting Education in Skill and Entrepreneurship',
    conductor: 'Organized by WEneurs Forum',
    format: 'National Seminar',
  },
];

export const GEOPOLITICS_TOPICS: GeopoliticsTopic[] = [
  {
    id: 'india-strategy',
    title: "India's Strategic Interests",
    regionLabel: 'Indo-Pacific & Indian Ocean Region',
    coordinates: '20.59° N, 78.96° E',
    summary:
      'Observing how digital infrastructure, maritime connectivity, and technological capability shape regional resilience and strategic autonomy.',
    focusPoints: ["India's Foreign Policy", 'Technology and National Security'],
  },
  {
    id: 'global-power',
    title: 'Global Geopolitics & International Relations',
    regionLabel: 'Eurasia, Atlantic & Multipolar Corridors',
    coordinates: '48.85° N, 2.35° E',
    summary:
      'Tracking shifting diplomatic alignments, economic interdependence, and institutional frameworks across major global regions.',
    focusPoints: ['Global Geopolitics', 'International Relations'],
  },
  {
    id: 'defence-innovation',
    title: 'Defence Innovation & Emerging Military Tech',
    regionLabel: 'Global R&D & Aerospace Hubs',
    coordinates: '12.97° N, 77.59° E',
    summary:
      'Studying how autonomous systems, AI-assisted analysis, aerospace engineering, and secure communications evolve across nations.',
    focusPoints: ['Defence Innovation Across Nations', 'Emerging Military Technologies'],
  },
  {
    id: 'security-architecture',
    title: 'Global Security Architecture',
    regionLabel: 'Transcontinental Digital & Maritime Corridors',
    coordinates: '1.35° N, 103.81° E',
    summary:
      'Understanding how cyber resilience, space assets, and critical infrastructure protection intersect with international stability.',
    focusPoints: ['Global Security Architecture', 'Technology and National Security'],
  },
];

export const BEYOND_THE_SCREEN_ITEMS = [
  {
    title: 'Geopolitics',
    note: 'Following shifting power dynamics and strategic diplomacy.',
    tag: 'STRATEGY',
  },
  {
    title: 'Defence Technology',
    note: 'Exploring aerospace, autonomous systems, and situational awareness.',
    tag: 'INNOVATION',
  },
  {
    title: 'Cybersecurity',
    note: 'Investigating digital resilience, threat surfaces, and access security.',
    tag: 'SECURITY',
  },
  {
    title: 'Badminton',
    note: 'Fast-paced precision, agility, and competitive focus on the court.',
    tag: 'SPORT',
  },
  {
    title: 'Emerging Technologies',
    note: 'Tracking breakthroughs in AI systems, tooling, and computing.',
    tag: 'FRONTIER',
  },
  {
    title: 'International Affairs',
    note: 'Connecting global developments with technological transformation.',
    tag: 'WORLDVIEW',
  },
];
