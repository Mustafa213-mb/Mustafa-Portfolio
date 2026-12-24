/**
 * All editable portfolio content lives in this file.
 * Add a skill by pushing a string. Add a project, role, school, or
 * Leave github/live/image empty until you have real URLs.
 */

export const site = {
  name: 'Mustafa Burhanuddin',
  shortName: 'Mustafa',
  roles: [
    'Frontend Developer',
    'Integration Developer',
  ],
  availability: 'Software Developer Intern · Global Trust IT Services',
  heroHeading: [
    { text: 'Hi, i am', serif: true },
    { text: 'Mustafa Burhanuddin', serif: false },
    // { text: 'a Frontend & Software Developer', serif: true },
  ],
  heroText:
    "a Frontend & Software Developer passionate about crafting interactive digital experiences, designing intuitive user interfaces, and building seamless solutions through modern web technologies.",
  primaryCta: 'Explore My Work',
  primaryHref: '#projects',
  secondaryCta: "Let's Connect",
  secondaryHref: '#contact',
  resumeCta: 'View Resume',
  resumeHref: '/Mustafa-Burhanuddin-Resume.pdf',
  email: 'burhanuddinmustafa435@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mustafa-burhanuddin-190282375/',
  github: 'https://github.com/Mustafa213-mb',
}

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const footerNav = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  index: '01',
  kicker: 'About',
  title: 'Between the system and the screen.',
  paragraphs: [
    'I am a Frontend Developer who enjoys turning ideas into clear, interactive digital experiences.',
    'My work spans modern interface development and practical Cloud platform integration. I am most interested in UI/UX, Web animations, Generative AI, and learning how new technologies can improve the way products work.',
  ],
  professionalInterests: [
    'Frontend Development',
    'Software Development',
    'UI/UX Design',
    'Cloud Platform Integration',
    'Learning New Technologies',
    'Generative AI',
  ],
  personalInterests: [
    'Gaming',
    'Football',
    'Cricket',
    'Exploring and learning new languages (Arabic, Japanese, Urdu, English)',
  ],
  communication: [
    'Written Communication',
    'Verbal Communication',
    'Team Collaboration',
  ],
  philosophy:
    'Good software feels clear: thoughtful on the surface, reliable underneath.',
  profile: [
    ['Name', 'Mustafa Burhanuddin'],
    ['Practice', 'Frontend Developer & Integration Developer'],
    ['Platforms', 'Git · MuleSoft · SAP BTP IS'],
    ['Interface', 'React · GSAP · Tailwind'],
    ['Now', 'Intern, Global Trust IT Services'],
  ],
}

export const stats = [
  {
    value: 2,
    label: 'Platforms in practice',
    detail: 'MuleSoft Anypoint and SAP BTP Integration Suite',
  },
  {
    value: 3,
    label: 'API-led layers',
    detail: 'Experience, process, and system APIs',
  },
  {
    value: 1,
    label: 'Current role',
    detail: 'Software Developer Intern',
  },
]

export const expertise = {
  index: '02',
  kicker: 'Expertise',
  title: 'Frontend developer with a Great sense of design.',
  intro:
    'Modern interfaces come first. Practical integration development adds another layer: APIs, transformations, and enterprise workflows that make applications communicate.',
  integration: {
    index: '02',
    title: 'Integration Development',
    body: [
      'I work with MuleSoft Anypoint Platform and SAP BTP Integration Suite to build and maintain integration flows between enterprise systems.',
      'My practical experience includes REST and SOAP APIs, DataWeave transformations, SAP CPI, Groovy, IDoc, and EDI data processing.',
    ],
    highlights: [
      'MuleSoft',
      'SAP BTP Integration Suite',
      'API development',
      'DataWeave',
      'Groovy Scripting',
      'REST / SOAP',
      'SAP IDoc integration',
    ],
  },
  frontend: {
    index: '01',
    title: 'Frontend Development',
    body: [
      'I also build the surface people touch. Semantic HTML, CSS, and JavaScript, composed in React, styled with Tailwind, and moved with GSAP.',
      'The habits are the same as integration work: clear structure, a responsive layout, and interaction that explains itself instead of decorating the page.',
    ],
    highlights: ['HTML', 'CSS', 'JavaScript', 'React.js', 'GSAP', 'Tailwind CSS'],
  },
}

export const apiLayers = [
  {
    name: 'Experience API',
    text: 'The contract a channel calls — stable for the consumer, independent of the systems behind it.',
  },
  {
    name: 'Process API',
    text: 'Orchestrates the business step: composition, routing, and the decisions between systems.',
  },
  {
    name: 'System API',
    text: 'A clean door onto one backend, so the process layer never speaks a private dialect.',
  },
]

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript ES6+',
      'React.js',
      'Responsive Design',
      'Tailwind CSS',
      'Bootstrap',
      'CSS Animations',
      'GSAP',
      'UI/UX Fundamentals',
    ],
  },
  {
    id: 'integration',
    title: 'Integration Development',
    skills: [
      'MuleSoft Anypoint Platform',
      'SAP BTP Integration Suite (SAP CPI)',
      'Postman',
      'API Integration',
      'REST APIs',
      'Groovy',
      'XML',
      'JSON',
    ],
  },
]

export const experienceSection = {
  index: '03',
  kicker: 'Experience',
  title: 'Building across applications and interfaces.',
  intro:
    'Practical software development experience across integration platforms, APIs, and enterprise data flows.',
}

// Newest roles first. Edit focus and exposure freely — they describe the
// internship focus you shared, not client metrics.
export const experience = [
  {
    id: 'global-trust',
    period: 'January 2026 – Present',
    role: 'Software Developer Intern',
    company: 'Global Trust IT Services – IT Product & Services',
    summary:
      'Enterprise integration development across SAP Integration Suite (SAP CPI), MuleSoft Anypoint Platform, and connected business systems.',
    focus: [
      'Worked on enterprise integration projects using SAP Integration Suite (SAP CPI) and MuleSoft Anypoint Platform.',
      'Developed and maintained integration flows, REST/SOAP APIs, and data transformation logic to enable seamless communication between enterprise systems.',
      'Contributed to SAP IDoc and EDI integrations, including data mapping, validation, and end-to-end data processing.',
      'Worked on enterprise integrations involving Snowflake, Microsoft Dataverse, and SAP systems.',
    ],
    exposure: [
      'MuleSoft',
      'Mule 4',
      'MuleSoft Anypoint Platform',
      'SAP CPI',
      'SAP BTP',
      'DataWeave',
      'REST APIs',
      'SOAP',
      'IDoc',
      'EDI',
      'Snowflake',
      'Dataverse',
    ],
  },
]

export const educationSection = {
  index: '05',
  kicker: 'Education',
  title: 'Learning milestones.',
  intro:
    'Academic foundations and focused frontend development learning.',
}

export const education = [
  {
    id: 'school',
    period: '01',
    title: 'Red Rose School Bhopal',
    detail: 'Class 10th · MP Board · Percentage: 79%',
  },
  {
    id: 'school',
    period: '02',
    title: 'Bhagat Singh Convent Higher Secondary School',
    detail: 'Qualification: Class 12th · Stream: PCM (Physics, Chemistry, Mathematics)',
  },
  {
    id: 'sheriyans',
    period: '03',
    title: 'Sheriyans Coding School',
    detail: 'Program: Frontend Development(Online Course) · Course: Cohort 2.0',
  },
]

export const contact = {
  index: '07',
  kicker: 'Contact',
  title: "Let's Build Something Great Together.",
  text: 'Have a Frontend project or Software idea, I would be glad to connect.',
  note: 'Available for conversations about Frontend development, Software projects.',
  cta: 'Start a conversation',
}
