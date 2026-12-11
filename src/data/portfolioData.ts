export type ProjectCategory = 'All' | 'Graphic Arts' | 'Web Systems'
export type ArchiveTab = 'All' | 'Systems' | 'UI/UX' | 'Web Dev' | 'Graphics'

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
  imageUrl: string
  gallery: string[]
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
  shortBio:
    'A fourth-year BSIT student with experience in frontend development, UI/UX design, software testing, software project management, and Python-based development.',
  aboutBio:
    'I am a fourth-year Bachelor of Science in Information Technology student with experience in frontend development, UI/UX design, software testing, and Python-based development. I have developed academic and personal projects such as scheduling systems, tracking systems, survey systems, and a visitor prediction model.',
  contactPrompt:
    'Got a project in mind, or just want to chat about design and cute things? Drop me a message below!',
  email: 'velenadrias02@gmail.com',
  phone: '0906-231-0179',
  linkedinUrl: 'https://www.linkedin.com/in/velen-v-adrias-309861411',
  location: 'Valenzuela / Metro Manila, Philippines',
  availability: 'Open for Opportunities, Freelance & Collabs',
  education: {
    school: 'Pamantasan ng Lungsod ng Valenzuela',
    degree: 'Bachelor of Science in Information Technology',
    year: '2023 – Present',
    focus: 'Web Development, Frontend Development, UI/UX Design, Quality Assurance & Project Management',
    coursework: 'Database Management, Operating Systems, Web Development',
    seniorHigh: {
      strand: 'Senior High School — STEM Strand',
      school: 'Paso De Blas National High School',
      year: '2021 – 2023',
    },
  },
  portraitUrl: '/assets/meee.jpg',
  animatedPortraitUrl: '/assets/me_animated-version.jpg',
  cvPdfUrl: '/cv/Velen-V-Adrias-CV.pdf',
}

export const FEATURED_PROJECT: ProjectItem = {
  id: 'pioquest-featured',
  title: 'PioQuest!',
  category: 'Web Systems',
  archiveTags: ['Systems', 'UI/UX', 'Web Dev'],
  bracketLabel: '[Website / Game]',
  role: 'Project Lead, UI/UX & Frontend Developer',
  year: '2026',
  shortDescription:
    'A web-based gamified companion and tour reservation system designed for the Dr. Pio Valenzuela Museum.',
  fullDescription:
    'PioQuest is a web-based gamified companion and tour reservation system designed for the Dr. Pio Valenzuela Museum. It modernizes the visitor experience by combining hassle-free online tour scheduling for guests and staff with interactive quests and digital exhibits that make exploring local history engaging and accessible.',
  highlights: [
    'Served as Project Lead coordinating milestones, documentation, design, and testing',
    'Built interactive pixel-art museum quests guided by Pyo-Pyo alongside digital exhibits',
    'Paired with the Museo ni Dr. Pio Valenzuela website featuring online tour reservations, FAQs, and visitor reviews',
  ],
  tools: ['React', 'Vite', 'Tailwind CSS', 'Figma', 'Python'],
  featured: true,
  tileVariant: 'lotus',
  status: 'Featured Project',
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
    label: 'Project Leadership',
    caption: 'Sprint planning, roadmaps & team syncs',
    accent: 'Software PM',
  },
  {
    id: 'slot-2',
    label: 'UI / UX Craft',
    caption: 'Wireframes, prototypes & visual systems',
    accent: 'Design Systems',
  },
  {
    id: 'slot-3',
    label: 'Quality Assurance',
    caption: 'Test cases, bug tracking & usability audits',
    accent: 'QA Testing',
  },
  {
    id: 'slot-4',
    label: 'Code & Data',
    caption: 'React frontends & Python ML models',
    accent: 'Frontend & Python',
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
  {
    id: 'pio-museo-quest',
    title: 'Pio Museo Quest & Website',
    category: 'Web Systems',
    archiveTags: ['UI/UX', 'Systems', 'Web Dev'],
    bracketLabel: '[UI/UX / Systems]',
    role: 'Project Lead & Frontend Developer',
    year: '2026',
    shortDescription:
      'Gamified museum companion and tour reservation website built for Museo ni Dr. Pio Valenzuela.',
    fullDescription:
      'Led the development of PioQuest! and the Museo ni Dr. Pio Valenzuela web portal — combining pixel-art interactive museum quests with seamless online tour reservations, exhibit guides, FAQs, and guest reviews.',
    highlights: [
      'Led team planning, scope management, and QA walkthroughs as Project Lead',
      'Designed the companion quest flow guided by Pyo-Pyo and responsive museum web pages',
      'Integrated online tour scheduling and digital history exhibits for local visitors',
    ],
    tools: ['React', 'Vite', 'Figma', 'Tailwind CSS', 'Jira'],
    featured: true,
    tileVariant: 'lotus',
    status: 'Capstone Project',
    imageUrl: '/assets/game/PioQuest/Poster.png',
    gallery: FEATURED_PROJECT.gallery,
  },
  {
    id: 'visitor-prediction-model',
    title: 'VISITOR_AI Prediction Model',
    category: 'Web Systems',
    archiveTags: ['Systems', 'Web Dev'],
    bracketLabel: '[Systems / Web Dev]',
    role: 'Python Developer & Data Analyst',
    year: '2026',
    shortDescription:
      'AI-powered visitor forecasting dashboard analyzing historical attendance trends with 7-day traffic predictions and PDF exports.',
    fullDescription:
      'A machine learning-based system that analyzes historical visitor datasets (149,900+ records) to generate automated insights, daily averages, peak-day forecasts, and visual model metrics inside a modern analytics dashboard.',
    highlights: [
      'Built Python ML pipeline using scikit-learn, Pandas, NumPy, and Matplotlib/Seaborn',
      'Designed an interactive dark/light forecasting dashboard with automated staffing insights',
      'Added model evaluation metrics views, data management, and one-click PDF report export',
    ],
    tools: ['Python', 'scikit-learn', 'Pandas', 'React', 'Vite'],
    featured: true,
    tileVariant: 'rio-red',
    status: 'ML Analytics System',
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
    archiveTags: ['Web Dev', 'Systems'],
    bracketLabel: '[Web Dev]',
    role: 'Frontend Developer & QA Tester',
    year: '2025',
    shortDescription:
      'City of Valenzuela ARTA-compliant customer satisfaction survey system for collecting and analyzing citizen feedback.',
    fullDescription:
      'Developed an ARTA-compliant Customer Satisfaction Survey portal tailored for City of Valenzuela public services, enabling residents across 33 barangays to evaluate transportation, waste management, and community programs efficiently.',
    highlights: [
      'Designed clean citizen-facing survey flows with clear service categories',
      'Built administrative dashboards to organize and review response analytics',
      'Executed thorough form validation and responsive usability testing',
    ],
    tools: ['HTML5', 'CSS3', 'JavaScript', 'MySQL', 'Figma'],
    featured: true,
    tileVariant: 'rio-red',
    status: 'Web System',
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
    archiveTags: ['Systems', 'Web Dev', 'UI/UX'],
    bracketLabel: '[Systems / Web Dev]',
    role: 'UI/UX & Frontend Developer',
    year: '2025',
    shortDescription:
      'Student study companion turning notes and definitions into instant flashcards, quizzes, and organized decks.',
    fullDescription:
      'A web platform designed to help students study smarter by organizing review materials, turning definitions into interactive flashcards and quizzes, and collaborating effectively with classmates.',
    highlights: [
      'Crafted a clean, motivating landing experience and distraction-free study views',
      'Structured flashcard decks, quiz flows, and user progress states',
      'Verified responsive behavior across desktop and mobile screen sizes',
    ],
    tools: ['React', 'HTML5', 'CSS3', 'Figma'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Academic System',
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
    archiveTags: ['Web Dev', 'Systems'],
    bracketLabel: '[Web Dev]',
    role: 'Developer & UI Designer',
    year: '2025',
    shortDescription:
      'Interactive educational application built around "Learn. Play. Conquer." to strengthen study habits and learning.',
    fullDescription:
      'An educational application designed to make learning engaging and productive through playful study modules, interactive quizzes, progress tracking, and friendly mascot visuals.',
    highlights: [
      'Designed welcoming onboarding, login, and interactive study quiz screens',
      'Built structured learning flows to encourage consistent study habits',
      'Tested user workflows end-to-end for smooth navigation and scoring',
    ],
    tools: ['C#', 'Python', 'Figma', 'Canva'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Educational App',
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
    role: 'Java Developer & QA Tester',
    year: '2025',
    shortDescription:
      'Desktop inventory and grocery tracking system for managing stock counts, purchases, item search, and transaction logs.',
    fullDescription:
      'A Java-based grocery inventory management system developed to monitor item prices, track stock quantities, process item purchases, add/remove stock, search inventory, and inspect transaction logs efficiently.',
    highlights: [
      'Implemented Buy Item, Add/Remove Stock, Search Item, and Transaction Logs features',
      'Maintained real-time quantity and pricing updates across inventory tables',
      'Verified data consistency across stock additions, deductions, and log views',
    ],
    tools: ['Java', 'MySQL', 'QA Testing'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Desktop System',
    imageUrl: '/assets/systems/tracking_system.png',
    gallery: ['/assets/systems/tracking_system.png'],
  },
  {
    id: 'viberary-kiddiecoin-uiux',
    title: 'Viberary & KiddieCoin UI/UX',
    category: 'Graphic Arts',
    archiveTags: ['UI/UX'],
    bracketLabel: '[UI/UX]',
    role: 'UI/UX Designer',
    year: '2025',
    shortDescription:
      'Mobile app interface prototypes including Viberary (e-book reader) and KiddieCoin (kids financial literacy) plus custom UI kits.',
    fullDescription:
      'A curated UI/UX portfolio spanning end-to-end mobile prototypes — Viberary (a modern digital reading library) and KiddieCoin (a playful kids budgeting and financial literacy app) — complemented by bespoke button and icon sets.',
    highlights: [
      'Designed complete multi-screen mobile flows from onboarding to profile management',
      'Tailored color psychology and visual hierarchy to distinct audiences (readers & kids)',
      'Created custom UI button states and cohesive icon libraries in Figma',
    ],
    tools: ['Figma', 'Illustrator', 'Photoshop'],
    featured: true,
    tileVariant: 'lotus',
    status: 'UI/UX Showcase',
    imageUrl: '/assets/ui-ux/viberary.jpg',
    gallery: [
      '/assets/ui-ux/viberary.jpg',
      '/assets/ui-ux/kiddiecoin.jpg',
      '/assets/ui-ux/buttons.jpg',
      '/assets/ui-ux/icons.jpg',
    ],
  },
  {
    id: 'nexus-brand-identity',
    title: 'NEXUS Brand Identity',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Brand & Graphic Designer',
    year: '2025',
    shortDescription:
      'Full tech/gaming brandboard featuring geometric emblem design, glitch wordmark variations, and stationery & signage mockups.',
    fullDescription:
      'Complete brand identity system for NEXUS ("Game. Work. Dominate."), encompassing primary logo construction, color swatches, dark/light wordmark treatments, storefront signage, business cards, cups, and packaging mockups.',
    highlights: [
      'Developed cohesive brand guidelines spanning digital, print, and physical merch',
      'Paired sharp hexagonal geometric iconography with kinetic glitch typography',
      'Produced realistic product and signage presentation mockups in Photoshop',
    ],
    tools: ['Photoshop', 'Illustrator', 'Canva'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Brand Identity',
    imageUrl: '/assets/graphicArts/photoshop/brandboard.jpg',
    gallery: [
      '/assets/graphicArts/photoshop/brandboard.jpg',
      '/assets/graphicArts/photoshop/nexus_logo.png',
      '/assets/graphicArts/photoshop/wordmark.jpg',
    ],
  },
  {
    id: 'photoshop-graphic-arts',
    title: 'Graphic Arts & Posters',
    category: 'Graphic Arts',
    archiveTags: ['Graphics'],
    bracketLabel: '[Graphics]',
    role: 'Graphic Artist',
    year: '2025',
    shortDescription:
      'Creative Photoshop explorations covering book covers, editorial posters, minimalist art, typography, and digital photo manipulation.',
    fullDescription:
      'A diverse visual collection created in Adobe Photoshop and Illustrator — spanning Blue Sakura art, editorial book cover design, punk collage posters, minimalist compositions, playful fruit typography, and character illustrations.',
    highlights: [
      'Explored diverse art directions from minimalist compositions to punk editorial spreads',
      'Combined custom typography, color grading, masking, and compositing techniques',
      'Delivered high-resolution visual assets for both print and digital display',
    ],
    tools: ['Photoshop', 'Illustrator', 'Canva'],
    featured: false,
    tileVariant: 'lotus',
    status: 'Creative Collection',
    imageUrl: '/assets/graphicArts/photoshop/bluesakura.jpg',
    gallery: [
      '/assets/graphicArts/photoshop/bluesakura.jpg',
      '/assets/graphicArts/photoshop/book_cover.jpg',
      '/assets/graphicArts/photoshop/minimalist.jpg',
      '/assets/graphicArts/photoshop/punk.jpg',
      '/assets/graphicArts/photoshop/fruitletter.jpg',
      '/assets/graphicArts/photoshop/minion.jpg',
    ],
  },
  {
    id: 'laro-ng-kapalaran',
    title: 'Laro ng Kapalaran',
    category: 'Web Systems',
    archiveTags: ['Systems', 'UI/UX'],
    bracketLabel: '[Game / UI/UX]',
    role: 'Game Designer & QA Tester',
    year: '2025',
    shortDescription:
      'Philippine folklore-inspired dark fantasy mobile game featuring atmospheric title artwork, mythical creatures, and mobile gameplay.',
    fullDescription:
      'A mobile game inspired by Philippine folklore and mythical creatures, featuring original dark fantasy character illustrations, atmospheric UI menus, and playtested mobile gameplay mechanics.',
    highlights: [
      'Contributed to game UI flow, visual presentation, and mobile playtesting',
      'Showcased Philippine folklore aesthetics across start menus and in-game screens',
      'Verified touch interactions, screen scaling, and gameplay stability on Android',
    ],
    tools: ['Figma', 'Photoshop', 'QA Testing'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Mobile Game',
    imageUrl: '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-56-46-178_com.SQUAD1.LarongKapalaran.jpg',
    gallery: [
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-56-46-178_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-56-53-472_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-58-08-925_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-58-25-311_com.SQUAD1.LarongKapalaran.jpg',
      '/assets/game/Laro ng Kapalaran/Screenshot_2025-10-23-17-59-25-126_com.SQUAD1.LarongKapalaran.jpg',
    ],
  },
  {
    id: 'game-of-hunters',
    title: 'Game of Hunters: Endless Night',
    category: 'Graphic Arts',
    archiveTags: ['Graphics', 'Systems'],
    bracketLabel: '[Game / Graphics]',
    role: 'Pixel Art & Game UI Designer',
    year: '2025',
    shortDescription:
      'Retro pixel-art monster hunter game menu, character sprites, and custom horror-themed game logo.',
    fullDescription:
      'Designed pixel-art characters, spooky monster sprites, custom title typography, and the main menu interface for Game of Hunters: Endless Night alongside its companion zombie game emblem.',
    highlights: [
      'Crafted expressive pixel-art hero and folklore monster character sprites',
      'Designed high-contrast atmospheric title screen and clean game navigation menu',
      'Created custom hand-styled horror typography and icon branding',
    ],
    tools: ['Photoshop', 'Pixel Art', 'Figma'],
    featured: false,
    tileVariant: 'rio-red',
    status: 'Game Art & UI',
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
    organization: 'Golden Suntec Solutions — Ortigas Center, Pasig City',
    description:
      'Managed functional/non-functional requirements, API specs, database schemas, and QA testing across Orca Trece, BSB Quick Wins, JZPB Odoo/MLM, and BIR Accreditation projects; mentored junior interns and prototyped Playwright + Robot Framework test automation.',
  },
  {
    period: '2025 – 2026',
    title: 'Project Lead — PioQuest! & Visitor Prediction Model',
    organization: 'Pamantasan ng Lungsod ng Valenzuela (BSIT)',
    description:
      'Directed sprint planning, UI/UX prototyping, QA testing, and React/Python delivery for the Dr. Pio Valenzuela Museum gamified companion, tour website, and AI visitor forecasting dashboard.',
  },
  {
    period: '2023 – Present',
    title: 'Member & Researcher',
    organization: 'Valenzuela Information Technology Society (VITS) & El Voluntario',
    description:
      'Participated in IT seminars and workshops with VITS and conducted research, data gathering, and information verification for El Voluntario publication materials (2023–2024).',
  },
]

export const CV_CERTIFICATES = [
  'Networking Basics (2025)',
  'Network Addressing and Basic Troubleshooting (2025)',
  'Network Support and Security (2025)',
  'Networking Devices and Initial Configuration (2025)',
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
