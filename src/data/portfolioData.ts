export type ProjectCategory = 'All' | 'Graphic Arts' | 'Web Systems'
export type ArchiveTab = 'All' | 'Systems' | 'Web Systems' | 'UI/UX' | 'Graphics'

export interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  archiveTags: Exclude<ArchiveTab, 'All'>[]
  bracketLabel: string
  role: string
  year: string
  shortDescription: string
  fullDescription: string
  highlights: string[]
  tools: string[]
  featured: boolean
  tileVariant: 'lotus' | 'rio-red'
  status: string
  previewLabel: string
  imageUrl: string
  gallery: string[]
}

export interface CertificateItem {
  title: string
  issuer: string
  year: string
  credlyUrl: string
}

export interface ToolkitItem {
  name: string
  short: string
  category: string
}

export interface ToolkitBand {
  id: string
  title: string
  theme: 'rio-red' | 'lotus'
  items: ToolkitItem[]
}

export const PROFILE = {
  brand: 'velenda',
  firstName: 'Velen',
  fullName: 'Velen V. Adrias',
  role: 'Project Manager',
  roles: ['BSIT Student', 'Project Manager', 'Quality Assurance', 'Graphic Designer'],
  shortBio:
    'Delivering structured, user-centered web systems through thoughtful project management, UI/UX design, and quality assurance. Focused on turning complex ideas into reliable, real-world digital solutions with collaborative teams.',
  aboutBio:
    'I am a fourth-year Bachelor of Science in Information Technology student specializing in software project management, quality assurance testing, system documentation, UI/UX support, and graphic design. Across academic and internship projects, I have helped guide scheduling, tracking, survey, museum, and prediction systems while crafting posters, brand identities, and visual assets.',
  contactPrompt:
    'Got a project in mind, or just want to chat about design and cute things? Reach out anytime through my channels!',
  email: 'velenadrias02@gmail.com',
  phone: '0906-231-0179',
  facebookUrl: 'https://www.facebook.com/',
  facebookHandle: 'Velen V. Adrias',
  linkedinUrl: 'https://www.linkedin.com/in/velen-v-adrias-309861411',
  githubUrl: 'https://github.com/ellenev25',
  githubHandle: '@ellenev25',
  location: 'Valenzuela / Metro Manila, Philippines',
  availability: 'Open for Opportunities, Freelance & Collabs',
  education: {
    school: 'Pamantasan ng Lungsod ng Valenzuela',
    degree: 'Bachelor of Science in Information Technology',
    year: '2023 – Present',
    focus: 'Software Project Management, Quality Assurance, System Documentation, UI/UX Support & Graphic Design',
    coursework: 'Database Management, Operating Systems, Software Engineering, Web Systems',
    seniorHigh: {
      strand: 'Senior High School — STEM Strand',
      school: 'Paso De Blas National High School',
      year: '2021 – 2023',
    },
  },
  portraitUrl: '/assets/meee.jpg',
  animatedPortraitUrl: '/assets/me_animated-version-seasalt.png',
  cvPdfUrl: '/cv/Velen-V-Adrias-CV.pdf',
}

export const FEATURED_PROJECT: ProjectItem = {
  id: 'pioquest-featured',
  title: 'PioQuest!',
  category: 'Web Systems',
  archiveTags: ['Systems', 'Web Systems', 'UI/UX', 'Graphics'],
  bracketLabel: '[Website / Game]',
  role: 'Project Manager, QA & Poster Designer',
  year: '2026',
  shortDescription:
    'A web-based gamified companion and tour reservation system designed for the Dr. Pio Valenzuela Museum.',
  fullDescription:
    'PioQuest is a web-based gamified companion and tour reservation system designed for the Dr. Pio Valenzuela Museum. As Project Lead, I coordinated team milestones, managed documentation and QA testing, supported UI/UX decisions, and created the official promotional poster to modernize how guests schedule tours and explore local history.',
  highlights: [
    'Led project planning, task coordination, sprint milestones, and team documentation as Project Lead',
    'Executed end-to-end quality assurance testing across museum quests and online tour reservations',
    'Designed the official pixel-art promotional poster and assisted with UI/UX layout reviews',
  ],
  tools: ['Jira', 'Figma', 'Photoshop', 'QA Testing', 'Documentation'],
  featured: true,
  tileVariant: 'lotus',
  status: 'Featured Project',
  previewLabel: 'Preview System',
  imageUrl: '/assets/game/PioQuest/Poster.png',
  gallery: [
    '/assets/game/PioQuest/Poster.png',
    '/assets/game/PioQuest/Dr. Pio/Screenshot 2026-03-09 112418.png',
    '/assets/webSystems/Dr. Pio Website/656377849_1674056460442459_5754544903470362845_n.jpg',
    '/assets/webSystems/Dr. Pio Website/655584289_964505302735843_733780607230130525_n.jpg',
    '/assets/webSystems/Dr. Pio Website/657884681_869761259419049_8407826754503234872_n.jpg',
    '/assets/webSystems/Dr. Pio Website/658186814_1500167671815273_237217127724771983_n.jpg',
    '/assets/webSystems/Dr. Pio Website/658926234_2185413815543159_1428100772807703636_n.jpg',
    '/assets/webSystems/Dr. Pio Website/660246548_946395334532851_3313973445063660864_n.jpg',
    '/assets/webSystems/Dr. Pio Website/662739816_4054084248215609_5532042302228317015_n.jpg',
  ],
}

export const ABOUT_GALLERY_SLOTS = [
  {
    id: 'slot-1',
    label: 'Project Management',
    caption: 'Sprint planning, roadmaps & team syncs',
    accent: 'Software PM',
    imageUrl: '/ojt/w06-1.jpg',
  },
  {
    id: 'slot-2',
    label: 'Quality Assurance',
    caption: 'Test cases, bug tracking & usability audits',
    accent: 'QA Testing',
    imageUrl: '/ojt/w04-5.jpg',
  },
  {
    id: 'slot-3',
    label: 'Graphic Design',
    caption: 'Posters, brandboards, slogans & artwork',
    accent: 'Visual Craft',
    imageUrl: '/assets/graphicArts/photoshop/book_cover.jpg',
  },
  {
    id: 'slot-4',
    label: 'Docs & UI/UX Support',
    caption: 'Requirements, flowcharts & interface feedback',
    accent: 'Documentation',
    imageUrl: '/assets/ui-ux/viberary.jpg',
  },
]

export const TOOLKIT_BANDS: ToolkitBand[] = [
  {
    id: 'pm-tools',
    title: 'Project Management Tools',
    theme: 'rio-red',
    items: [
      { name: 'Jira', short: 'JR', category: 'Agile Sprints' },
      { name: 'Trello', short: 'TR', category: 'Kanban Boards' },
      { name: 'Notion', short: 'NT', category: 'Docs & Wikis' },
      { name: 'Asana', short: 'AS', category: 'Task Tracking' },
      { name: 'ClickUp', short: 'CU', category: 'Workflows' },
      { name: 'Miro', short: 'MR', category: 'Roadmapping' },
      { name: 'Slack', short: 'SL', category: 'Team Comms' },
      { name: 'MS Project', short: 'MP', category: 'Gantt Charts' },
    ],
  },
  {
    id: 'creative-tools',
    title: 'Creative Tools',
    theme: 'lotus',
    items: [
      { name: 'Figma', short: 'FG', category: 'UI/UX Design' },
      { name: 'Canva', short: 'CV', category: 'Brand Graphics' },
      { name: 'Illustrator', short: 'Ai', category: 'Vector Art' },
      { name: 'Photoshop', short: 'Ps', category: 'Photo Editing' },
      { name: 'Adobe XD', short: 'Xd', category: 'Prototyping' },
      { name: 'Framer', short: 'FR', category: 'Interactive UI' },
      { name: 'Procreate', short: 'PR', category: 'Illustration' },
      { name: 'CapCut', short: 'CC', category: 'Motion & Video' },
    ],
  },
  {
    id: 'qa-tools',
    title: 'Quality Assurance',
    theme: 'rio-red',
    items: [
      { name: 'Postman', short: 'PM', category: 'API Testing' },
      { name: 'Selenium', short: 'SE', category: 'E2E Automation' },
      { name: 'Cypress', short: 'CY', category: 'Web Testing' },
      { name: 'Playwright', short: 'PW', category: 'Cross-Browser' },
      { name: 'Jest', short: 'JT', category: 'Unit Testing' },
      { name: 'TestRail', short: 'TR', category: 'Test Cases' },
      { name: 'JMeter', short: 'JM', category: 'Load Testing' },
      { name: 'DevTools', short: 'DT', category: 'Debugging' },
    ],
  },
  {
    id: 'tech-stack',
    title: 'Tech Stack',
    theme: 'lotus',
    items: [
      { name: 'React', short: 'RE', category: 'Frontend UI' },
      { name: 'TypeScript', short: 'TS', category: 'Type Safety' },
      { name: 'Tailwind', short: 'TW', category: 'Styling' },
      { name: 'Vite', short: 'VT', category: 'Build Tool' },
      { name: 'Python', short: 'PY', category: 'ML & Backend' },
      { name: 'HTML5', short: 'H5', category: 'Markup' },
      { name: 'CSS3', short: 'C3', category: 'Layouts' },
      { name: 'Git & GitHub', short: 'GH', category: 'Version Control' },
    ],
  },
]

export const PROJECTS: ProjectItem[] = [
  // ── SYSTEMS & WEB SYSTEMS ────────────────────────────────────────────────
  {
    id: 'pio-museo-quest',
    title: 'PioQuest! & Museum Website',
    category: 'Web Systems',
    archiveTags: ['Systems', 'Web Systems'],
    bracketLabel: '[Web Systems / Game]',
    role: 'Project Manager, QA & Poster Designer',
    year: '2026',
    shortDescription:
      'Gamified companion and online tour reservation website for Museo ni Dr. Pio Valenzuela featuring interactive quests and digital exhibits.',
    fullDescription:
      'Coordinated development and testing for PioQuest! and the Museo ni Dr. Pio Valenzuela web portal. Managed project timelines, prepared documentation, verified quest & reservation workflows via QA testing, supported UI/UX refinements, and designed the promotional poster.',
    highlights: [
      'Managed milestones, deliverables, and team coordination as Project Lead',
      'Performed functional and usability QA testing across quest screens and tour booking forms',
      'Created the official PioQuest! poster and collaborated on UI/UX screen reviews',
    ],
    tools: ['Jira', 'Figma', 'Photoshop', 'QA Testing', 'Documentation'],
    featured: true,
    tileVariant: 'lotus',
    status: 'Capstone Project',
    previewLabel: 'Preview System',
    imageUrl: '/assets/game/PioQuest/Poster.png',
    gallery: FEATURED_PROJECT.gallery,
  },
  {
    id: 'visitor-prediction-model',
    title: 'VISITOR_AI Prediction Model',
    category: 'Web Systems',
    archiveTags: ['Systems', 'Web Systems'],
    bracketLabel: '[Systems]',
    role: 'Project Manager, QA & Documentation',
    year: '2026',
    shortDescription:
      'AI-powered visitor forecasting dashboard analyzing 149,900+ attendance records with 7-day traffic predictions and automated staffing insights.',
    fullDescription:
      'Guided project delivery, technical documentation, and QA validation for VISITOR_AI — a machine learning analytics platform that forecasts daily visitor volume, highlights peak traffic patterns, and exports executive PDF reports.',
    highlights: [
      'Managed project planning, documentation structure, and milestone reviews',
      'Tested dashboard views, forecast figures, light/dark modes, and PDF report exports',
      'Provided UI/UX clarity feedback to keep complex forecasting metrics readable',
    ],
    tools: ['QA Testing', 'Documentation', 'Trello', 'Figma'],
    featured: true,
    tileVariant: 'rio-red',
    status: 'ML Analytics System',
    previewLabel: 'Preview System',
    imageUrl: '/assets/systems/Visitor_Prediction/VP_1.png',
    gallery: [
      '/assets/systems/Visitor_Prediction/VP_1.png',
      '/assets/systems/Visitor_Prediction/VP_2.png',
      '/assets/systems/Visitor_Prediction/VP_3.png',
      '/assets/systems/Visitor_Prediction/VP_4.png',
      '/assets/systems/Visitor_Prediction/VP_5.png',
      '/assets/systems/Visitor_Prediction/Screenshot 2026-05-22 224856.png',
      '/assets/systems/Visitor_Prediction/Screenshot 2026-05-22 225735.png',
      '/assets/systems/Visitor_Prediction/Screenshot 2026-05-22 230011.png',
      '/assets/systems/Visitor_Prediction/Screenshot 2026-05-22 230136.png',
      '/assets/systems/Visitor_Prediction/Screenshot 2026-05-22 230223.png',
    ],
  },
  {
    id: 'arta-survey-system',
    title: 'ARTA Survey System',
    category: 'Web Systems',
    archiveTags: ['Web Systems', 'Systems'],
    bracketLabel: '[Web Systems]',
    role: 'Project Manager, QA & Documentation',
    year: '2025',
    shortDescription:
      'City of Valenzuela ARTA-compliant customer satisfaction survey portal built to collect and evaluate citizen feedback across 33 barangays.',
    fullDescription:
      'Oversaw requirements documentation, test case execution, and usability quality checks for the City of Valenzuela Customer Satisfaction Survey System covering transportation, waste management, and community safety.',
    highlights: [
      'Prepared requirements documentation and organized team review checkpoints',
      'Tested survey submission flows, form validation, and analytics views for bugs',
      'Assisted with UI/UX layout suggestions to make citizen surveys quick to complete',
    ],
    tools: ['QA Testing', 'Documentation', 'Figma', 'Trello'],
    featured: true,
    tileVariant: 'rio-red',
    status: 'Web System',
    previewLabel: 'Preview System',
    imageUrl: '/assets/webSystems/ARTA/Screenshot 2026-05-29 142902.png',
    gallery: [
      '/assets/webSystems/ARTA/Screenshot 2026-05-29 142902.png',
      '/assets/webSystems/ARTA/Screenshot 2026-05-29 142927.png',
      '/assets/webSystems/ARTA/Screenshot 2026-05-29 143007.png',
      '/assets/webSystems/ARTA/Screenshot 2026-05-29 143022.png',
      '/assets/webSystems/ARTA/Screenshot 2026-05-29 143037.png',
      '/assets/webSystems/ARTA/Screenshot 2026-05-29 143048.png',
    ],
  },
  {
    id: 'studybuddy-system',
    title: 'StudyBuddy System',
    category: 'Web Systems',
    archiveTags: ['Web Systems', 'Systems'],
    bracketLabel: '[Web Systems]',
    role: 'Project Manager, QA & UI/UX Support',
    year: '2025',
    shortDescription:
      'Student learning platform turning study notes and definitions into instant flashcards, quizzes, and collaborative study sets.',
    fullDescription:
      'Coordinated project deliverables, authored supporting documentation, and ran quality assurance checks across StudyBuddy’s onboarding, flashcard deck creation, and quiz modules while supporting UI/UX polish.',
    highlights: [
      'Tracked feature completion and documented functional workflows',
      'Verified flashcard creation, quiz flows, and error states through manual QA',
      'Contributed UI/UX feedback for clean, distraction-free student study screens',
    ],
    tools: ['QA Testing', 'Documentation', 'Figma', 'Trello'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Web System',
    previewLabel: 'Preview System',
    imageUrl: '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142229.png',
    gallery: [
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142229.png',
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142302.png',
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142321.png',
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142339.png',
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142409.png',
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142419.png',
      '/assets/systems/StuddyBuddy/Screenshot 2026-05-29 142433.png',
    ],
  },
  {
    id: 'brainboost-app',
    title: 'BrainBoost App',
    category: 'Web Systems',
    archiveTags: ['Systems'],
    bracketLabel: '[Systems]',
    role: 'Project Manager, QA & Documentation',
    year: '2025',
    shortDescription:
      'Interactive educational application ("Learn. Play. Conquer.") designed to help students build better study habits through quizzes and learning modules.',
    fullDescription:
      'Supported BrainBoost as Project Manager and Quality Assurance tester — organizing project milestones, writing documentation, assisting with visual/UI feedback, and verifying login, quiz, and score workflows.',
    highlights: [
      'Coordinated project timelines and compiled academic system documentation',
      'Executed QA test cases across login flows, interactive quizzes, and scoring screens',
      'Helped refine screen layout consistency and friendly educational visual elements',
    ],
    tools: ['QA Testing', 'Documentation', 'Canva', 'Figma'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Educational App',
    previewLabel: 'Preview System',
    imageUrl: '/assets/webSystems/BrainBoost/BrainBoost_1.png',
    gallery: [
      '/assets/webSystems/BrainBoost/BrainBoost_1.png',
      '/assets/webSystems/BrainBoost/BrainBoost_2.png',
      '/assets/webSystems/BrainBoost/BrainBoost_3.png',
      '/assets/webSystems/BrainBoost/BrainBoost_4.png',
      '/assets/webSystems/BrainBoost/BrainBoost_5.png',
      '/assets/webSystems/BrainBoost/BrainBoost_6.png',
      '/assets/webSystems/BrainBoost/BrainBoost_7.png',
    ],
  },
  {
    id: 'real-joy-tracking-system',
    title: 'Real Joy Grocery Tracking',
    category: 'Web Systems',
    archiveTags: ['Systems'],
    bracketLabel: '[Systems]',
    role: 'Quality Assurance & Documentation',
    year: '2025',
    shortDescription:
      'Desktop grocery inventory tracking system for monitoring item prices, stock counts, purchases, item search, and transaction logs.',
    fullDescription:
      'Conducted quality assurance testing and system documentation for the Real Joy Grocery Tracking System, verifying accurate stock deductions, item additions, search queries, and log history updates.',
    highlights: [
      'Tested Buy Item, Add/Remove Stock, Search Item, and Display Logs functionalities',
      'Documented test cases and verified stock count accuracy across edge cases',
      'Assisted in organizing system documentation and user guide steps',
    ],
    tools: ['QA Testing', 'Documentation', 'Test Cases'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Desktop System',
    previewLabel: 'Preview System',
    imageUrl: '/assets/systems/tracking_system.png',
    gallery: ['/assets/systems/tracking_system.png'],
  },
  {
    id: 'laro-ng-kapalaran',
    title: 'Laro ng Kapalaran',
    category: 'Web Systems',
    archiveTags: ['Systems'],
    bracketLabel: '[Game / QA]',
    role: 'Quality Assurance & UI/UX Support',
    year: '2025',
    shortDescription:
      'Philippine folklore-inspired dark fantasy mobile game featuring mythical characters, atmospheric start menus, and Android gameplay.',
    fullDescription:
      'Performed playtesting, bug reporting, and UI/UX review support for Laro ng Kapalaran — checking screen flows, menu navigation, visual clarity, and gameplay consistency on mobile devices.',
    highlights: [
      'Conducted structured mobile playtesting and logged UI & gameplay bugs',
      'Assisted with menu readability and user flow feedback across game screens',
      'Verified screen scaling and touch controls on Android hardware',
    ],
    tools: ['QA Testing', 'Game Testing', 'UI/UX Support'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Mobile Game',
    previewLabel: 'Preview Game',
    imageUrl: '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-56-46-178_com.SQUAD1.LarongKapalaran.jpg',
    gallery: [
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-56-46-178_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-56-53-472_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-58-08-925_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-58-25-311_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-59-25-126_com.SQUAD1.LarongKapalaran.jpg',
    ],
  },

  // ── UI/UX (SEPARATE INDIVIDUAL CARDS) ────────────────────────────────────
  {
    id: 'viberary-uiux',
    title: 'Viberary Mobile App UI',
    category: 'Graphic Arts',
    archiveTags: ['UI/UX'],
    bracketLabel: '[UI/UX]',
    role: 'UI/UX Contributor',
    year: '2025',
    shortDescription:
      'Mobile e-book and novel reading app interface featuring onboarding, daily updates discovery, and a personal reading archive.',
    fullDescription:
      'Collaborated on the mobile UI/UX design for Viberary — crafting clean purple-accented layouts across the welcome screen, home discovery feed, and organized Currently Reading / Download / Archive shelves.',
    highlights: [
      'Helped structure intuitive bottom navigation and clear category tabs',
      'Contributed visual hierarchy and spacing for book cover grids and search bars',
      'Focused on comfortable mobile browsing for daily digital readers',
    ],
    tools: ['Figma', 'UI/UX Design'],
    featured: true,
    tileVariant: 'lotus',
    status: 'Mobile UI Concept',
    previewLabel: 'Preview Design',
    imageUrl: '/assets/ui-ux/viberary.jpg',
    gallery: ['/assets/ui-ux/viberary.jpg'],
  },
  {
    id: 'kiddiecoin-uiux',
    title: 'KiddieCoin Mobile App UI',
    category: 'Graphic Arts',
    archiveTags: ['UI/UX'],
    bracketLabel: '[UI/UX]',
    role: 'UI/UX Contributor',
    year: '2025',
    shortDescription:
      'Playful financial literacy mobile app UI for kids featuring savings goals, budgeting mini-games, and friendly profile controls.',
    fullDescription:
      'Assisted in designing the kid-friendly mobile interface for KiddieCoin, using cheerful color-coded screens (Home Goals, Budgeting Games, and Profile) to make learning money habits approachable for young users.',
    highlights: [
      'Helped craft clear, playful button layouts suited for children and beginners',
      'Designed distinct visual themes per tab (Home, Games, Profile) for easy recognition',
      'Balanced friendly illustrations with legible typography and progress bars',
    ],
    tools: ['Figma', 'Canva', 'UI/UX Design'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Mobile UI Concept',
    previewLabel: 'Preview Design',
    imageUrl: '/assets/ui-ux/kiddiecoin.jpg',
    gallery: ['/assets/ui-ux/kiddiecoin.jpg'],
  },
  {
    id: 'pixel-ui-buttons',
    title: 'Pixel Game UI Button Set',
    category: 'Graphic Arts',
    archiveTags: ['UI/UX', 'Graphics'],
    bracketLabel: '[UI/UX / Graphics]',
    role: 'Graphic & UI Asset Designer',
    year: '2025',
    shortDescription:
      'Custom 10-piece retro pixel-art game button set covering Play, Pause, Close, Audio, Mute, Menu, Help, Music, Rewind, and Fast-Forward.',
    fullDescription:
      'Created a cohesive warm-orange pixel-art UI control pack tailored for 2D retro games, complete with crisp beveled highlights, high-contrast iconography, and uniform button proportions.',
    highlights: [
      'Designed 10 matching game HUD & menu buttons from scratch',
      'Maintained pixel-grid consistency and clear silhouettes at small sizes',
      'Ready for direct integration into indie & student game menus',
    ],
    tools: ['Photoshop', 'Pixel Art', 'Figma'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'UI Asset Pack',
    previewLabel: 'Preview Asset',
    imageUrl: '/assets/ui-ux/buttons.jpg',
    gallery: ['/assets/ui-ux/buttons.jpg'],
  },
  {
    id: 'custom-vector-icons',
    title: 'Minimal Utility Icon Set',
    category: 'Graphic Arts',
    archiveTags: ['UI/UX', 'Graphics'],
    bracketLabel: '[UI/UX / Graphics]',
    role: 'Graphic & UI Asset Designer',
    year: '2025',
    shortDescription:
      'Custom 10-icon flat monochrome vector set spanning contact, tools, location, promotions, social media, and building symbols.',
    fullDescription:
      'Illustrated a clean monochrome icon collection crafted with consistent stroke weight and visual balance for use across business websites, mobile interfaces, and print collateral.',
    highlights: [
      'Built 10 unified utility icons including phone, ruler, pin, wrench, and social marks',
      'Maintained consistent visual weight and clean geometric shapes',
      'Exported cleanly for crisp display across web and graphic layouts',
    ],
    tools: ['Illustrator', 'Photoshop'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Icon Pack',
    previewLabel: 'Preview Asset',
    imageUrl: '/assets/ui-ux/icons.jpg',
    gallery: ['/assets/ui-ux/icons.jpg'],
  },

  // ── GRAPHIC DESIGN (SEPARATE INDIVIDUAL CARDS — CREATED BY VELEN!) ───────
  {
    id: 'nexus-brand-identity',
    title: 'NEXUS Brand Identity',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      'Full gaming & tech brandboard ("Game. Work. Dominate.") with hexagonal logo mark, glitch wordmark, signage, and packaging mockups.',
    fullDescription:
      'Designed the complete visual identity for NEXUS — crafting the slogan "Game. Work. Dominate.", geometric emblem, glitch typography variations, color palette, storefront signage, business cards, cups, and product packaging mockups.',
    highlights: [
      'Created the original NEXUS logo, glitch wordmark, and brand slogan',
      'Designed dark/light logo variants and a cohesive cyan-to-black color system',
      'Produced realistic signage, stationery, cup, and box mockups in Photoshop',
    ],
    tools: ['Photoshop', 'Illustrator', 'Canva'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Brand Identity',
    previewLabel: 'Preview Brandboard',
    imageUrl: '/assets/graphicArts/photoshop/brandboard.jpg',
    gallery: [
      '/assets/graphicArts/photoshop/brandboard.jpg',
      '/assets/graphicArts/photoshop/wordmark.jpg',
      '/assets/graphicArts/photoshop/nexus_logo.png',
    ],
  },
  {
    id: 'cappuccino-minimalist-poster',
    title: 'Cappuccino Minimalist Poster',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      'Bold minimalist coffee poster pairing a clean forest-green & cream split layout with witty headline typography ("Because Murder Is Wrong").',
    fullDescription:
      'Designed an eye-catching minimalist café poster centered around a custom-branded paper coffee cup mockup, diagonal two-tone green composition, and punchy modern sans-serif typography.',
    highlights: [
      'Composed clean geometric color-blocking in forest green, warm cream, and amber',
      'Crafted bold display typography and playful coffee-lover slogan copy',
      'Integrated custom cup sleeve branding and soft studio shadow grounding',
    ],
    tools: ['Photoshop', 'Illustrator'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Poster Design',
    previewLabel: 'Preview Poster',
    imageUrl: '/assets/graphicArts/photoshop/minimalist.jpg',
    gallery: ['/assets/graphicArts/photoshop/minimalist.jpg'],
  },
  {
    id: '5rs-advocacy-poster',
    title: '5Rs Environmental Punk Poster',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      'Grunge/punk collage advocacy poster highlighting the 5Rs ("Refuse, Reduce, Reuse, Repurpose, Recycle") over a hopeful seedling composite.',
    fullDescription:
      'Created an expressive environmental awareness poster blending distressed cutout typography, halftone textures, and dramatic sky-and-seedling photo manipulation to spotlight sustainability.',
    highlights: [
      'Combined ransom-style punk lettering, halftone fills, and distressed textures',
      'Composited hands holding a green sprout against a dramatic twilight backdrop',
      'Balanced bold slogan readability with layered visual storytelling',
    ],
    tools: ['Photoshop'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Advocacy Poster',
    previewLabel: 'Preview Poster',
    imageUrl: '/assets/graphicArts/photoshop/punk.jpg',
    gallery: ['/assets/graphicArts/photoshop/punk.jpg'],
  },
  {
    id: 'orv-book-cover',
    title: "Omniscient Reader's Book Cover",
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      "Hardcover book cover and spine mockup concept for Omniscient Reader's Viewpoint featuring editorial serif framing and atmospheric blending.",
    fullDescription:
      "Designed a collector-style hardcover book jacket and spine layout for Omniscient Reader's Viewpoint, combining delicate white border framing, classic serif typography, and soft studio mockup presentation.",
    highlights: [
      'Designed both front cover layout and custom vertical spine artwork',
      'Paired restrained serif typography with an atmospheric twilight palette',
      'Presented in a clean soft-blush 3D hardcover studio mockup',
    ],
    tools: ['Photoshop'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Book Cover Design',
    previewLabel: 'Preview Artwork',
    imageUrl: '/assets/graphicArts/photoshop/book_cover.jpg',
    gallery: ['/assets/graphicArts/photoshop/book_cover.jpg'],
  },
  {
    id: 'sakura-typography',
    title: 'Sakura Photo-Masked Lettering',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      'Clipping-mask typography artwork embedding blooming cherry blossom scenery inside bold serif lettering on a muted twilight purple ground.',
    fullDescription:
      'A Photoshop typography experiment combining clipping masks, subtle inner bevel highlights, and contrasting muted slate-purple negative space to showcase vibrant spring sakura photography inside each letterform.',
    highlights: [
      'Applied precision clipping masks and crisp edge detailing to serif letterforms',
      'Balanced vibrant cherry blossom photography against calm negative space',
      'Clean editorial composition suitable for prints or digital banners',
    ],
    tools: ['Photoshop'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Typography Art',
    previewLabel: 'Preview Artwork',
    imageUrl: '/assets/graphicArts/photoshop/bluesakura.jpg',
    gallery: ['/assets/graphicArts/photoshop/bluesakura.jpg'],
  },
  {
    id: 'orange-fruit-lettering',
    title: 'Orange Fruit Typography',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      'Playful calligram illustration warping the letters of "ORANGE" organically into the silhouette of a citrus fruit with a leafy stem.',
    fullDescription:
      'Hand-crafted custom letterforms warped and arranged into a recognizable orange silhouette topped with crisp green leaves — demonstrating playful typographic storytelling and form balance.',
    highlights: [
      'Transformed custom lettering cleanly into a circular fruit calligram',
      'Used bold citrus orange and leaf green for instant visual clarity',
      'Great showcase of creative typography and brand-ready icon thinking',
    ],
    tools: ['Illustrator', 'Photoshop'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Typography Art',
    previewLabel: 'Preview Artwork',
    imageUrl: '/assets/graphicArts/photoshop/fruitletter.jpg',
    gallery: ['/assets/graphicArts/photoshop/fruitletter.jpg'],
  },
  {
    id: 'minion-vector-art',
    title: 'Minimalist Character Eye Art',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Designer',
    year: '2025',
    shortDescription:
      'Pop-art inspired minimalist vector character study pairing a metallic goggle gradient with a bold bubblegum-pink background.',
    fullDescription:
      'A crisp vector geometry and gradient shading study reimagining a playful one-eyed goggled character in a vibrant pink palette.',
    highlights: [
      'Built entirely with clean concentric vector geometry and metallic radial gradients',
      'Bold pop-art color contrast designed for stickers, covers, or wallpapers',
    ],
    tools: ['Illustrator', 'Photoshop'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Vector Illustration',
    previewLabel: 'Preview Artwork',
    imageUrl: '/assets/graphicArts/photoshop/minion.jpg',
    gallery: ['/assets/graphicArts/photoshop/minion.jpg'],
  },
  {
    id: 'game-of-hunters',
    title: 'Game of Hunters: Endless Night',
    category: 'Graphic Arts',
    archiveTags: ['Graphics', 'Systems'],
    bracketLabel: '[Game / Graphics]',
    role: 'Graphic Designer & QA Support',
    year: '2025',
    shortDescription:
      'Retro horror-fantasy game title screen, custom claw-scratch logo lettering, pixel character showcase, and companion zombie emblem.',
    fullDescription:
      'Created the atmospheric game title artwork, custom horror lettering, menu visual composition, and companion zombie logo emblem for Game of Hunters: Endless Night, alongside testing menu transitions.',
    highlights: [
      'Designed high-contrast title typography and dramatic red-and-obsidian layout',
      'Created the companion zombie game emblem and promotional artwork',
      'Supported game menu usability and visual quality checks',
    ],
    tools: ['Photoshop', 'Pixel Art', 'Canva'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Game Artwork',
    previewLabel: 'Preview Artwork',
    imageUrl: '/assets/game/Game/Game of Hunters Endless Night.png',
    gallery: [
      '/assets/game/Game/Game of Hunters Endless Night.png',
      '/assets/game/zombie_game_logo.png',
    ],
  },
]

export const EXPERIENCE_TIMELINE = [
  {
    period: 'Jun – Oct 2026',
    title: 'Quality Assurance Tester & Project Manager Intern',
    organization: 'Golden Suntec Solutions, Inc. — Ortigas Center, Pasig City',
    description:
      'Managed functional/non-functional requirements, API specs, database schemas, and QA testing across Orca Trece, BSB Quick Wins, JZPB Odoo/MLM, and BIR Accreditation projects; mentored junior interns and demonstrated Playwright + Robot Framework test automation.',
  },
  {
    period: '2025 – 2026',
    title: 'Project Manager, QA & Graphic Designer — Academic Systems',
    organization: 'Pamantasan ng Lungsod ng Valenzuela (BSIT)',
    description:
      'Led project coordination, documentation, and QA testing for PioQuest!, VISITOR_AI, ARTA Survey System, StudyBuddy, and BrainBoost while creating promotional posters, brand identities, and UI/UX visual support.',
  },
  {
    period: '2023 – Present',
    title: 'Member & Researcher',
    organization: 'Valenzuela Information Technology Society (VITS) & El Voluntario',
    description:
      'Participated in IT seminars and workshops with VITS and conducted research, data gathering, and information verification for El Voluntario publication materials (2023–2024).',
  },
]

export const CV_CERTIFICATES: CertificateItem[] = [
  {
    title: 'LFS101: Introduction to Linux',
    issuer: 'The Linux Foundation',
    year: '2025',
    credlyUrl: 'https://www.credly.com/badges/90d4871c-8b42-4adf-965a-1ac681bc49cd/public_url',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    credlyUrl: 'https://www.credly.com/badges/34e10d02-b261-465a-a2b7-3f9bd39be27e/public_url',
  },
  {
    title: 'Network Addressing and Basic Troubleshooting',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    credlyUrl: 'https://www.credly.com/badges/f9d0f1e9-f40c-4643-88f9-739f044b424b/public_url',
  },
  {
    title: 'Networking Devices and Initial Configuration',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    credlyUrl: 'https://www.credly.com/badges/518153bd-0803-4551-8438-b51795115382/public_url',
  },
  {
    title: 'Network Support and Security',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    credlyUrl: 'https://www.credly.com/badges/6066062d-9159-4ffa-a757-71015ba34e5c/public_url',
  },
]

export const CV_SEMINARS = [
  {
    category: 'Project Management',
    items: ['Strategic Project Management: Aligning Projects with Organizational Goals'],
  },
  {
    category: 'Software Development',
    items: [
      'IT Developer Life Hacks: Working SMART as a Computer Programmer',
      'Launch Your Tech Career: The High-Demand Skillset of a Full Stack Web Developer',
    ],
  },
  {
    category: 'Software Quality Assurance',
    items: ['Press Start to Level Up: Best Practices in Game Testing'],
  },
  {
    category: 'Cybersecurity, Networking & Industry',
    items: [
      'VITSploration: An Exploration of Different IT Industries',
      'Fortifying the Future: Navigating the Landscape of Cybersecurity Essentials',
      'Securing Connections: Strategies for Network and Cybersecurity',
    ],
  },
]
