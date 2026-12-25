// All the portfolio's text lives here: edit this file to change the content.
// A link left as '' is hidden on the page.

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
