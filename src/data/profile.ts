// Single source of truth for all portfolio content.
// Edit this file to update the site; components only read from here.

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'tiktok' | 'email'

export interface Social {
  key: SocialKey
  label: string
  href: string
  handle: string
}

export interface Experience {
  role: string
  company: string
  location: string
  start: string
  end: string
  current?: boolean
  summary: string
  bullets: string[]
  stack: string[]
}

export interface Project {
  title: string
  tagline: string
  category: string
  year: string
  description: string
  stack: string[]
  org?: string
  live?: string
  code?: string
  image?: string
  featured?: boolean
}

export const profile = {
  name: 'Aditya Kishor Dahal',
  firstName: 'Aditya',
  initials: 'AD',
  title: 'Software Developer II',
  company: 'Maitri Services',
  location: 'Kathmandu, Nepal',
  email: 'toadityadahal@gmail.com',
  photo: '/profile.webp',
  resume: '/Aditya-Kishor-Dahal-Resume.pdf',
  roles: ['Software Developer II', 'Frontend Engineer', 'React · Next.js · Angular'],
  pitch:
    'I build fast, responsive web applications with React, Next.js and Angular — from banking and healthcare platforms to playful 3D experiences in the browser.',
  yearsLabel: '3+ yrs',
}

export const socials: Social[] = [
  { key: 'github', label: 'GitHub', href: 'https://github.com/adityadahal', handle: 'adityadahal' },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aditya-kishor-dahal-5132a7236',
    handle: 'aditya-kishor-dahal',
  },
  {
    key: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/adityauploads',
    handle: '@adityauploads',
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@adityauploadss',
    handle: '@adityauploadss',
  },
  { key: 'email', label: 'Email', href: `mailto:${profile.email}`, handle: profile.email },
]

export const stats = [
  { value: 3, suffix: '+', label: 'Years of experience' },
  { value: 3, suffix: '', label: 'Companies' },
  { value: 4, suffix: '', label: 'Featured projects' },
  { value: 3, suffix: '', label: 'Industries served' },
]

export const about = {
  heading: 'Interfaces that feel effortless',
  paragraphs: [
    "I'm a frontend-focused software developer in Kathmandu with 3+ years building robust web applications in React, Next.js and Angular. I've shipped software for banking, healthcare and pharmacy businesses, and I care about interfaces that are fast, responsive and easy to use.",
    "Today I'm a Software Developer II at Maitri Services, building a US healthcare coding platform with Next.js and TypeScript. Outside work I build playful things, like dashain.live — a 3D Dashain bus ride home with a Nepali jukebox.",
  ],
  highlights: [
    'Building a US healthcare coding platform in Next.js and TypeScript at Maitri Services',
    'Delivered banking, video-banking and audit software in Angular at Bitskraft',
    "Built Pharmedica's pharmacy inventory and billing frontend in React",
    'Created dashain.live, a browser 3D game with Three.js and Web Audio',
  ],
  capabilities: [
    {
      icon: 'layout',
      title: 'Frontend Engineering',
      body: 'React, Next.js and Angular applications with clean component architecture and responsive, accessible UI.',
    },
    {
      icon: 'landmark',
      title: 'Enterprise & Fintech UI',
      body: 'Banking, audit and video-banking interfaces with RxJS and NgRx for predictable, performant state.',
    },
    {
      icon: 'plug',
      title: 'API Integration',
      body: 'RESTful APIs wired cleanly into the frontend, with hands-on Express and Spring Boot backend work.',
    },
    {
      icon: 'sparkles',
      title: 'Creative Web',
      body: 'Interactive 3D and audio experiences in the browser with Three.js, Canvas and the Web Audio API.',
    },
  ],
} as const

export const toolkit = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML / CSS', 'Java', 'SQL'] },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Angular', 'RxJS', 'NgRx', 'Bootstrap', 'Tailwind CSS'],
  },
  { group: 'Backend', items: ['Express', 'Spring Boot', 'REST APIs'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { group: 'Creative & Media', items: ['Three.js', 'Web Audio API', 'WebRTC', 'Canvas'] },
  { group: 'Tools', items: ['Git', 'Ubuntu', 'Windows', 'Vercel'] },
]

export const marquee = [
  'React',
  'Next.js',
  'TypeScript',
  'Angular',
  'JavaScript',
  'RxJS',
  'NgRx',
  'Three.js',
  'Tailwind CSS',
  'Express',
  'Spring Boot',
  'PostgreSQL',
  'MongoDB',
  'Git',
]

export const projects: Project[] = [
  {
    title: 'Dashain.live — Ghar Jaadai',
    tagline: 'A 3D micro-bus ride home for Dashain, with a jukebox',
    category: 'Personal / 3D Web',
    year: '2026',
    description:
      'Every Dashain, people who work in the Kathmandu valley crowd into micro-buses to travel home. Dashain.live recreates that ride in the browser. Pick a destination such as Sindhuli, Janakpur, Rajbiraj, Dharan or Ilam — up to 545 km away — and press Space: the tape deck and the wheels start together. Play Nepali or Hindi songs on the jukebox, sound the horn, take the driver’s seat or switch to night driving with headlight beams, passing chiya pasals, Thakali khana stops, bridges, rivers, landslides and potholes on the mini-map.',
    stack: ['Three.js', 'JavaScript', 'Web Audio API', 'YouTube IFrame API', 'Canvas'],
    live: 'https://www.dashain.live',
    image: '/projects/dashain.webp',
    featured: true,
  },
  {
    title: 'Mikha',
    tagline: 'AI-enabled video collaboration & video banking',
    category: 'Fintech / Video',
    year: '2023',
    org: 'Bitskraft Technology',
    description:
      'A highly secure, enterprise-grade audio-visual communication platform that keeps organisations connected with customers through virtual face-to-face service. Built the WebRTC app and the video banking system.',
    stack: ['Angular', 'WebRTC', 'Vidyo.io', 'TypeScript'],
  },
  {
    title: 'Internal Audit',
    tagline: 'Audit management for internal audit teams',
    category: 'Enterprise',
    year: '2023',
    org: 'Bitskraft Technology',
    description:
      'Web-based audit management software that helps internal auditors plan, execute and manage their audit activities. Built the user interface in Angular and maintained the Spring Boot backend.',
    stack: ['Angular', 'Spring Boot', 'TypeScript'],
  },
  {
    title: 'Pharmedica',
    tagline: 'Pharmacy inventory management & billing',
    category: 'Healthcare',
    year: '2022',
    org: 'Amtrix Technology',
    description:
      'A pharmacy inventory management and billing system that removes the hassle of running a pharmacy store. Built and implemented the user-facing application for a seamless, intuitive experience.',
    stack: ['React', 'JavaScript', 'Bootstrap'],
  },
]

export const experience: Experience[] = [
  {
    role: 'Software Developer II',
    company: 'Maitri Services',
    location: 'Pulchowk, Kathmandu',
    start: 'Mar 2024',
    end: 'Present',
    current: true,
    summary: 'Building a US healthcare coding platform with Next.js and TypeScript.',
    bullets: [
      'Developing a US healthcare coding platform with Next.js.',
      'Implementing RESTful APIs on the frontend.',
      'Developing and deploying applications to test and production.',
      'Taking part in Agile sprint planning, daily stand-ups and retrospectives.',
      'Improving UI/UX, performance and code quality through code reviews and best practices.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'REST'],
  },
  {
    role: 'Software Developer',
    company: 'Bitskraft Nepal',
    location: 'Naxal, Kathmandu',
    start: 'Dec 2022',
    end: 'Feb 2024',
    summary: 'Developed and delivered banking software with Angular.',
    bullets: [
      'Developed and delivered banking software with the Angular framework.',
      'Implemented RESTful APIs on the frontend.',
      'Used RxJS and NgRx for smooth, performant state handling.',
      'Followed coding standards and best practices for consistent, readable code.',
      'Delivered highly responsive web designs, coordinating with the team lead, QA and developers.',
    ],
    stack: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Spring Boot'],
  },
  {
    role: 'Software Developer',
    company: 'Amtrix Technology',
    location: 'Chabahil, Kathmandu',
    start: 'May 2022',
    end: 'Dec 2022',
    summary: 'Built user-oriented healthcare software with React.',
    bullets: [
      'Developed user-oriented software for the healthcare industry with React.',
      'Designed modern, highly responsive web-based user interfaces.',
      'Worked with other engineers on a well-structured, flexible system architecture and its APIs.',
    ],
    stack: ['React', 'JavaScript', 'Bootstrap'],
  },
]

export const education = {
  school: 'Islington College',
  degree: 'Bachelor of Information Technology',
  location: 'Kathmandu',
  start: '2019',
  end: '2022',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'toolkit', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
