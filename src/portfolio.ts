// Every fact and link in the portfolio lives here.
// Sources: the public LinkedIn and GitHub profiles and public New Horizon
// College of Engineering records. Update this file when the profile changes.

export const profile = {
  name: 'Abhipriyo Kabi',
  role: 'IN QA at NVIDIA',
  location: 'Bengaluru, Karnataka, India',
  linkedin: 'https://www.linkedin.com/in/abhipriyo-k-464022225',
  github: 'https://github.com/BootLoader03',
  email: 'officialkabi03@gmail.com',
  phone: '+91 63866 65100',
  phoneHref: 'tel:+916386665100',
  whatsapp: 'https://wa.me/916386665100',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Work', href: '#work' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Credentials', href: '#credentials' },
]

export const hero = {
  badge: 'IN QA at NVIDIA · Bengaluru, India',
  lines: ['Reliable', 'systems.', 'Real-world'],
  accent: 'impact.',
  description:
    "I'm Abhipriyo Kabi — a Computer Engineering graduate and IN QA at NVIDIA. I care about the details that make technology work for people.",
  primary: { label: 'Explore my work', href: '#work' },
  secondary: { label: 'Connect on LinkedIn', href: profile.linkedin },
  meta: [
    { label: 'Currently', value: 'IN QA at NVIDIA' },
    { label: 'Focus', value: 'AI, data & quality' },
    { label: 'Education', value: "B.E. Computer Engineering '25" },
  ],
}

export const tickerItems = [
  'Quality assurance',
  'AI & data',
  'Python',
  'Software development',
  'Process excellence',
  'Leadership',
  'Continuous learning',
]

export const stats = [
  { value: 8.01, decimals: 2, label: 'CGPA · Computer Engineering' },
  { value: 5, label: 'Verified certifications' },
  { value: 2, label: 'Personal builds' },
  { value: 6, label: 'Roles & communities' },
]

export const principles = [
  {
    icon: 'focus',
    title: 'Clarity over noise',
    description: 'I like problems broken into small, testable parts — and solutions that are easy to explain.',
  },
  {
    icon: 'shield',
    title: 'Ownership end to end',
    description: 'I stay close to the details until the outcome is right, not just until the task is closed.',
  },
  {
    icon: 'users',
    title: 'Learn, then lead',
    description: 'I share what I learn, listen first, and make room for the people around me to do their best work.',
  },
]

export type JourneyItem = {
  company: string
  role: string
  period: string
  location: string
  description: string
  tags: string[]
  current?: boolean
  kind: 'work' | 'community'
}

export const journey: JourneyItem[] = [
  {
    company: 'NVIDIA',
    role: 'IN QA',
    period: 'Apr 2026 — Present',
    location: 'Bengaluru, Karnataka, India',
    description:
      'Working in quality assurance, building on hands-on experience with autonomous vehicle data labeling and quality processes.',
    tags: ['Quality assurance', 'AI data', 'Process discipline'],
    current: true,
    kind: 'work',
  },
  {
    company: 'NVIDIA',
    role: 'Process Executive',
    period: 'Oct 2025 — Apr 2026',
    location: 'India',
    description:
      'Supported data and process operations for autonomous vehicle data labeling, with a focus on consistency and quality.',
    tags: ['AV data labeling', 'Process operations', 'Accuracy'],
    kind: 'work',
  },
  {
    company: 'Cyberdiplomat',
    role: 'Cybersecurity IT/OT Development Intern',
    period: '2024 — 2025 · 184 days',
    location: 'External internship · Final year',
    description:
      'Contributed to cybersecurity development work across IT and OT environments as part of the final-year engineering internship.',
    tags: ['Cybersecurity', 'IT/OT', 'Development'],
    kind: 'work',
  },
  {
    company: 'Alumni Club · NHCE',
    role: 'Secretary',
    period: '2022 — 2023',
    location: 'New Horizon College of Engineering',
    description:
      'Served on the student alumni club committee, helping coordinate events, communication and community initiatives.',
    tags: ['Student leadership', 'Coordination', 'Communication'],
    kind: 'community',
  },
  {
    company: 'IEEE',
    role: 'Member',
    period: 'Mar 2022 — Feb 2023',
    location: 'Bangalore Urban, Karnataka',
    description: 'Took part in the IEEE student community and its technical and professional development activities.',
    tags: ['Community', 'Technology'],
    kind: 'community',
  },
  {
    company: 'Mood Indigo · IIT Bombay',
    role: 'Indigo Squad Member',
    period: 'Sep 2022 — Dec 2022',
    location: 'IIT Bombay',
    description: 'Joined the Indigo Squad for Mood Indigo, Asia’s largest student-run cultural festival.',
    tags: ['Campus community', 'Events'],
    kind: 'community',
  },
]

export const education = {
  degree: 'B.E. Computer Engineering',
  school: 'New Horizon College of Engineering',
  period: '2021 — 2025',
  grade: 'CGPA 8.01',
  school2: 'Kendriya Vidyalaya',
  grade2: 'HSC · 85%',
}

export type Project = {
  index: string
  title: string
  subtitle: string
  description: string
  year: string
  tags: string[]
  explores: string[]
  repo: string
  demo: 'split' | 'engine'
  reverse?: boolean
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'Splitwise Clone API',
    subtitle: 'Shared expenses, made simple',
    description:
      'A mobile app that helps people split and manage shared expenses easily — like bills with roommates or group travel costs.',
    year: '2024',
    tags: ['API design', 'Expense splitting', 'Mobile app'],
    explores: ['Shared expense logic', 'Group balances & settlements', 'Clean API flows'],
    repo: 'https://github.com/BootLoader03/Splitwise-clone',
    demo: 'split',
  },
  {
    index: '02',
    title: 'Gaming Engine',
    subtitle: 'Built from scratch with raylib',
    description:
      'A software framework that provides the basic tools needed to build interactive 2D and 3D games from scratch.',
    year: '2024',
    tags: ['Game engine', '2D & 3D', 'Rendering', 'raylib'],
    explores: ['Core game loop', '2D & 3D building blocks', 'Rendering with raylib'],
    repo: 'https://github.com/BootLoader03/Gaming-Engine-raylib-',
    demo: 'engine',
    reverse: true,
  },
]

export type ToolkitGroup = {
  key: string
  index: string
  title: string
  tagline: string
  description: string
  skills: string[]
  icon: 'quality' | 'code' | 'people'
}

export const toolkit: ToolkitGroup[] = [
  {
    key: 'quality',
    index: '01',
    title: 'Quality & Data',
    tagline: 'I care about the details that make a result trustworthy.',
    description:
      'From autonomous vehicle data labeling to quality assurance, I bring patience, consistency and a process-first mindset to complex datasets.',
    skills: ['Quality assurance', 'AV data labeling', 'Data science', 'Process operations', 'Attention to detail', 'Documentation'],
    icon: 'quality',
  },
  {
    key: 'code',
    index: '02',
    title: 'Code & AI',
    tagline: 'I like building things that make sense.',
    description:
      'I am growing my craft in Python, machine learning and software development, with a focus on practical, understandable systems.',
    skills: ['Python', 'Machine learning', 'Deep learning', 'Generative AI', 'Software development', 'API fundamentals'],
    icon: 'code',
  },
  {
    key: 'people',
    index: '03',
    title: 'Leadership & People',
    tagline: 'Good work gets better when people feel included.',
    description:
      'Leading the Alumni Club as Secretary and taking part in IEEE and Mood Indigo taught me how to coordinate, communicate and follow through.',
    skills: ['Student leadership', 'Event coordination', 'Team communication', 'Community building', 'Ownership'],
    icon: 'people',
  },
]

export type Certification = {
  title: string
  issuer: string
  year: string
  credentialId?: string
  url: string
  accent: string
  icon: 'sparkles' | 'code' | 'database' | 'terminal' | 'brain'
}

export const certifications: Certification[] = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    year: '2025',
    credentialId: '323316384OCI25GAIOCP',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=2351C567B81864FF01E2D109917459E1B447421C21E4303DA4EBD19825AFC68B',
    accent: '#ffb27a',
    icon: 'sparkles',
  },
  {
    title: 'Software Engineer Intern',
    issuer: 'HackerRank',
    year: '2025',
    credentialId: '285F6FFBDODC',
    url: 'https://www.hackerrank.com/certificates/285f6ffbd0dc',
    accent: '#c9f75a',
    icon: 'code',
  },
  {
    title: 'Data Science',
    issuer: 'GeeksforGeeks',
    year: '2025',
    url: 'https://media.geeksforgeeks.org/courses/certificates/b9690a5841631d6b6eb6202347934026.pdf',
    accent: '#7dd3fc',
    icon: 'database',
  },
  {
    title: 'Python (Basic)',
    issuer: 'HackerRank',
    year: '2022',
    credentialId: '3EA86575DB53',
    url: 'https://www.hackerrank.com/certificates/3ea86575db53',
    accent: '#c9f75a',
    icon: 'terminal',
  },
  {
    title: 'Machine Learning & Deep Learning in Python',
    issuer: 'Udemy',
    year: '2022',
    credentialId: 'UC-0ecc3e40-66ae-48a2-b073-0a037e1b52c1',
    url: 'https://ude.my/UC-0ecc3e40-66ae-48a2-b073-0a037e1b52c1',
    accent: '#ff8f8f',
    icon: 'brain',
  },
]

export const contact = {
  eyebrow: 'Let’s connect',
  title: 'Good work starts with a',
  accent: 'conversation.',
  description:
    'I am always happy to talk about quality, AI, data, software — or a problem worth solving. Ask the AI assistant about my background, or reach me on email, phone, WhatsApp, LinkedIn or GitHub.',
  primary: 'Talk to me',
}
