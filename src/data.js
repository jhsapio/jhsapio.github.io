// All the portfolio's text lives here: edit this file to change the content.
// A link left as '' is hidden on the page.

// project screenshots (emails and browser bars removed before adding them)
import sdvsShot from './assets/projects/sdvs.jpg'
import layagShot from './assets/projects/layag.jpg'
import itd110Shot from './assets/projects/itd110.jpg'

export const profile = {
  name: 'John Hero S. Sapio',
  degree: 'BS Information Technology · Database Systems',
  school: 'MSU – Main Campus',
  location: 'Marawi City, Philippines',
  tagline:
    'I build web apps from the database up: data models, access control, dashboards, and reports that people can actually use.',
  openTo: 'Open to OJT / internship',
  links: {
    github: 'https://github.com/jhsapio',
    linkedin: 'https://www.linkedin.com/in/john-hero-sapio-77aab0380',
    facebook: 'https://www.facebook.com/johnhero.sapio.3',
    instagram: 'https://www.instagram.com/thereal_heroo/',
    email: 'mailto:sapiojohnhero@gmail.com'
  }
}

export const about = [
  "I'm a BSIT student majoring in Database Systems at MSU – Main Campus in Marawi City. I like turning messy data into things people can actually use: clear dashboards, simple reports, and systems that are easy to work with.",
  'For our capstone, I helped build MSU-SDVS, a student data visualization system for the university, using Vue, Quasar, and Firebase. It taught me that good software is in the details: access rules, data validation, and testing every flow before it ships.',
  "I'm looking for an OJT where I can learn from a real team, especially in web development, QA, data analytics, or database work."
]

// icon: name on skillicons.dev (left out when there is none)
// capstone: true = used in MSU-SDVS, shown with a blue dot
export const skills = [
  {
    group: 'Frontend',
    items: [
      { name: 'HTML', icon: 'html', capstone: true },
      { name: 'CSS', icon: 'css', capstone: true },
      { name: 'Sass', icon: 'sass' },
      { name: 'JavaScript', icon: 'js', capstone: true },
      { name: 'Vue 3', icon: 'vue', capstone: true },
      { name: 'Quasar', capstone: true },
      { name: 'Pinia', icon: 'pinia', capstone: true },
      { name: 'React', icon: 'react' },
      { name: 'Vite', icon: 'vite' }
    ]
  },
  {
    group: 'Backend & Data',
    items: [
      { name: 'Firebase Auth', icon: 'firebase', capstone: true },
      { name: 'Cloud Firestore', icon: 'firebase', capstone: true },
      { name: 'Security Rules', capstone: true },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Chart.js', capstone: true },
      { name: 'SheetJS (Excel/CSV)', capstone: true },
      { name: 'jsPDF', capstone: true }
    ]
  },
  {
    group: 'QA & Testing',
    items: [
      { name: 'Manual testing', capstone: true },
      { name: 'Writing test cases', capstone: true },
      { name: 'Bug reporting' }
    ]
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: 'git', capstone: true },
      { name: 'GitHub', icon: 'github', capstone: true },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'pnpm', icon: 'pnpm' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'EmailJS', capstone: true }
    ]
  }
]

// from "how-i-work.txt" in the GitHub profile README
export const howIWork = [
  'Small, clear commits',
  "Code that's easy to read and maintain",
  'Teamwork with Git and pull requests',
  'Always learning something new'
]

// what I'm picking up right now; edit as this changes
export const learning = [
  { name: 'React', icon: 'react', note: 'building this portfolio with it' },
  { name: 'QA testing', note: 'writing clearer, more complete test cases' }
]

// projects: the first one is shown as the large featured card
export const projects = [
  {
    name: 'MSU-SDVS',
    image: sdvsShot,
    subtitle: 'Student Data Visualization System',
    description:
      "A web system for Mindanao State University – Main Campus that turns student records into dashboards, reports, and searchable data for the university's offices.",
    features: [
      'Dashboards by college, year level, sex, age, grades, and an interactive map of home regions',
      'CSV and Excel upload with validation, cleaning, and duplicate checks',
      'Five user roles, with access enforced by Firestore security rules',
      'Custom search with filters, trends across terms, and CSV export',
      'Excel and PDF reports, activity logs, and notifications'
    ],
    myPart: [
      'Account sign-up with an institutional email, admin approval, and approval or rejection emails',
      'Firestore security rules for the five roles',
      'Data upload and the admin-approved student deletion flow',
      'Per-term summaries so the dashboards load quickly',
      'Chart animations, settings, and help pages'
    ],
    tech: [
      { name: 'Vue 3', icon: 'vue' },
      { name: 'Quasar' },
      { name: 'Pinia', icon: 'pinia' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'Chart.js' },
      { name: 'SheetJS' },
      { name: 'jsPDF' },
      { name: 'EmailJS' }
    ],
    stats: [
      { value: '2', label: 'developers' },
      { value: '5', label: 'user roles' },
      { value: '675', label: 'commits' },
      { value: '6 mo', label: 'Jun – Dec 2026' }
    ],
    badges: ['Capstone', 'Defended Dec 2026'],
    // the live system holds real student data and the repo is private,
    // so there are no public links; visitors can ask for a demo instead
    links: { live: '', code: '' }
  },
  {
    name: 'LAYAG',
    image: layagShot,
    subtitle: 'FIL 101 Final Project · Sama Dilaut Digital Heritage',
    description:
      'A digital home for the Sama Dilaut language, culture, and history: Sinama words and expressions, maritime traditions, lepa boats, and community stories.',
    features: [
      'Browse Sinama words, traditions, stories, and lepa boats',
      'Accounts for registered users and administrators',
      'Community contributions and simple analytics',
      'Light and dark themes',
      'Plain HTML, CSS, and JavaScript with no build step'
    ],
    myPart: [], // TODO: ask what I built in this project
    tech: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'js' },
      { name: 'Vercel', icon: 'vercel' }
    ],
    stats: [],
    badges: ['Group project', 'Live'],
    links: {
      live: 'https://layag-project-msu.vercel.app',
      code: 'https://github.com/Abdulazis-edres10/fil101_systemProject'
    }
  },
  {
    name: 'Cultural Heritage DB',
    image: itd110Shot,
    subtitle: 'ITD110 Group Project',
    description:
      'A cultural heritage database with an admin portal for managing entries and public listings that anyone can browse.',
    features: [
      'Admin portal with login and registration',
      'Public listings that visitors can browse without an account',
      'Built with React and TypeScript on Vite'
    ],
    myPart: [], // TODO: ask what I built in this project
    tech: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Vite', icon: 'vite' }
    ],
    stats: [],
    badges: ['Group project'],
    links: {
      live: '',
      code: 'https://github.com/Piiipang1/itd110-cultural-heritage-project'
    }
  }
]
