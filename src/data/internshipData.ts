export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday'

export const WEEKDAYS: Weekday[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
]

export interface DayPhoto {
  caption: string
  imageUrl?: string
}

export interface DayLog {
  day: Weekday
  date: string
  location?: string
  statusBadge?: string
  activities: string[]
  photos: DayPhoto[]
}

export interface InternshipWeek {
  week: number
  code: string
  dateRange: string
  title: string
  summary: string
  coverImage?: string
  bentoVariant: 'gray' | 'white' | 'rio-red' | 'split-red' | 'split-white'
  days: Record<Weekday, DayLog>
}

export const INTERNSHIP_INFO = {
  internName: 'Velen V. Adrias',
  school: 'Pamantasan ng Lungsod ng Valenzuela',
  college: 'College of Engineering and Information Technology',
  company: 'Golden Suntec Solutions, Inc.',
  shortCompany: 'GSS',
  industry: 'Software Development, ERP & Automation',
  address: '30th Floor, The Orient Square Building, F. Ortigas Jr. Rd., Brgy. San Antonio, Ortigas Center, Pasig City',
  shortLocation: 'Ortigas Center, Pasig City',
  affiliation: 'Member, Philippine Software Industry Association (PSIA)',
  contactEmail: 'inquiry@goldensuntec.net',
  roles: 'QA Tester & Project Manager Intern',
  duration: 'June 22 – October 2, 2026',
  weeksCount: '15 Weeks',
  heroImage: '/ojt/w15-1.jpg',
  heroImages: [
    {
      src: '/ojt/w15-1.jpg',
      caption: 'Golden Suntec Solutions, Inc. · Final Week Team Photo',
    },
    {
      src: '/ojt/team-v1.jpg',
      caption: 'Golden Suntec Solutions, Inc. · Ortigas Center Team',
    },
  ],
  companyProductsDetailed: [
    {
      name: 'Odoo ERP',
      subtitle: 'Enterprise resource planning, Sales, Purchase, Inventory & Accounting',
    },
    {
      name: 'Ledger+',
      subtitle: 'Next-generation accounting, tax computation & financial reporting',
    },
    {
      name: 'HRCapital+',
      subtitle: 'Human resource management, automated payroll & timekeeping',
    },
    {
      name: 'GEMS',
      subtitle: 'End-to-end event management, registration & logistics control',
    },
  ],
  companyOverview: [
    'Golden Suntec Solutions, Inc. is a Philippine technology company founded over a decade ago in Pasig, Metro Manila, with combined operations dedicated to software engineering and automation. Sworn in as a member of the Philippine Software Industry Association (PSIA), the company delivers Odoo ERP implementations, custom mobile applications, application integration, and enterprise business systems.',
    'Guided by a commitment to orchestrating best-of-breed solutions across business software and home & building automation, the organization builds scalable, global-standard platforms — including Ledger+ (Accounting System), HRCapital+ (HR, Payroll & Timekeeping), and GEMS (Event Management System).',
  ],
  vision:
    'A company for the world that brings innovative products and services tailored to the needs of the people, enabling development.',
  mission:
    'To grow as a preferred provider of quality technology products and services by continuously improving systems and processes while upholding public safety, environmental protection, and community development.',
  flagshipProducts: ['Odoo ERP', 'Ledger+', 'HRCapital+', 'GEMS', 'Mobile Apps'],
  keyProjects: [
    'Orca Trece',
    'BSB Quick Wins',
    'JZPB Odoo & MLM',
    'MACAS Sales & Invoicing',
    'Playwright + Robot Framework QA',
  ],
  roleResponsibilities: [
    {
      title: 'Quality Assurance & Testing',
      summary:
        'Executed functional, regression, and live production smoke testing across Odoo ERP modules (Sales, Purchase, Inventory, Invoicing, Dealers, MLM) and BIR Annex F compliance checklists via OneDev Kanban boards.',
      tags: ['OneDev QA', 'Smoke Testing', 'Test Cases', 'BIR Annex F'],
    },
    {
      title: 'Project Management & Specs',
      summary:
        'Prepared structured project documentation including Functional & Non-Functional Requirements, Use Case Diagrams, System Flowcharts, File Architecture, API Specifications, and ERD Database Schemas.',
      tags: ['FRD & NFR', 'Use Cases', 'API Specs', 'ERD Schema'],
    },
    {
      title: 'Client Coordination & Manuals',
      summary:
        'Participated in onsite Go-Live preparation sessions, translated client feedback into prioritized tickets, and authored step-by-step Odoo user training manuals using Scribe.',
      tags: ['Go-Live Prep', 'Issue Triage', 'Scribe Guides', 'Training Manuals'],
    },
    {
      title: 'Test Automation & Mentoring',
      summary:
        'Studied and demonstrated automated end-to-end testing workflows combining Robot Framework with Playwright, while mentoring incoming junior interns on Odoo navigation and QA practices.',
      tags: ['Playwright', 'Robot Framework', 'Peer Mentoring', 'Post-Mortem'],
    },
  ],
}

const ORTIGAS = 'Golden Suntec Solutions, Ortigas Center, Pasig City'
const BSB_MANILA = 'BSB Junrose Corporation, Sta. Cruz, Manila'
const MARIKINA = 'JZPB Site, Brgy. Fortune, Marikina City'

export const INTERNSHIP_WEEKS: InternshipWeek[] = [
  // ── WEEK 1 ───────────────────────────────────────────────────────────────
  {
    week: 1,
    code: 'W01',
    dateRange: 'Jun 22 – Jun 26, 2026',
    title: 'Company Orientation & Odoo ERP Intro',
    summary: 'Onboarded to BSB & Golden Suntec, assigned QA Tester & PM roles for Orca Trece and BSB Quick Wins.',
    coverImage: '/ojt/w01-1.jpg',
    bentoVariant: 'gray',
    days: {
      Monday: {
        day: 'Monday',
        date: 'June 22, 2026',
        location: BSB_MANILA,
        activities: [
          "Attended the company orientation conducted by Ma'am Hydee and learned about the history, mission, rules, policies, and organizational structure of BSB Corporation.",
          'Became familiar with the different company departments, offices, and key personnel I will be working with during my internship.',
          "Learned about the company's workplace expectations, daily procedures, and professional responsibilities as an incoming intern.",
        ],
        photos: [
          { caption: 'Odoo ERP Workspace Setup', imageUrl: '/ojt/w01-1.jpg' },
          { caption: 'Sales & Inventory Video Walkthrough', imageUrl: '/ojt/w01-2.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'June 23, 2026',
        location: ORTIGAS,
        activities: [
          "Attended an orientation with my supervisor, Ma'am Mika, and learned about the Odoo system, its basic workflow, and my internship responsibilities.",
          'Learned the overall workflow, navigation, and daily business operations supported by the Odoo system.',
          'Explored the different modules, features, and functions available in Odoo to better understand how the system is used.',
          'Assisted in troubleshooting desktop computers by identifying common hardware and software issues and observing basic repair procedures.',
        ],
        photos: [
          { caption: 'Exploring Odoo ERP Modules', imageUrl: '/ojt/w01-1.jpg' },
          { caption: 'Odoo Sales & Inventory Demo', imageUrl: '/ojt/w01-2.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'June 24, 2026',
        location: ORTIGAS,
        activities: [
          "Attended an orientation with Mr. Lawrence, the company developer, to discuss internship responsibilities, assigned roles, daily team practices, and the company's ERP system.",
          'Assigned the roles of Quality Assurance Tester and Project Manager for the Orca Trece and BSB Quick Wins projects, covering feature testing, issue review, and project documentation (Functional & Non-Functional Requirements, Use Case Diagrams).',
          'Learned how Sales and Inventory processes are managed within Odoo through video demos and actual transactions.',
          'Encoded sales records from Google Sheets into Odoo while verifying accuracy and completeness, and tested assigned OneDev tickets.',
        ],
        photos: [
          { caption: 'Odoo Sales & Inventory Demo & Training', imageUrl: '/ojt/w01-2.jpg' },
          { caption: 'Odoo Modules Overview', imageUrl: '/ojt/w01-1.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'June 25, 2026',
        location: ORTIGAS,
        activities: [
          'Continued learning the overall workflow and business processes supported by the Odoo system through daily observation and practice.',
          'Continued testing assigned system features by checking whether reported issues had been properly resolved.',
          'Improved my understanding of the software testing process by documenting results and reporting any remaining issues.',
        ],
        photos: [
          { caption: 'Odoo Workflow Practice', imageUrl: '/ojt/w01-1.jpg' },
          { caption: 'System Testing & Demo Reference', imageUrl: '/ojt/w01-2.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'June 26, 2026',
        location: ORTIGAS,
        activities: [
          'Completed the remaining system testing tasks and updated their status based on testing results.',
          'Learned the overall workflow, features, and main functions of the Orca Trece project to better understand its purpose.',
          'Drafted the initial Functional Requirements for the Orca Trece project by identifying its main features, user actions, and expected system responses.',
        ],
        photos: [
          { caption: 'Orca Trece Requirements & Odoo Reference', imageUrl: '/ojt/w01-2.jpg' },
          { caption: 'Odoo Workspace', imageUrl: '/ojt/w01-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 2 ───────────────────────────────────────────────────────────────
  {
    week: 2,
    code: 'W02',
    dateRange: 'Jun 29 – Jul 03, 2026',
    title: 'Orca Trece Functional Requirements',
    summary: 'Completed first draft of Orca Trece Functional Requirements and brainstormed BSB Quick Wins.',
    bentoVariant: 'white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'June 29, 2026',
        location: ORTIGAS,
        activities: [
          'Created the initial draft and overall structure of the Functional Requirements document for the Orca Trece project by organizing its format and main sections.',
          'Drafted the Functional Requirements for the Dashboard module by identifying its purpose, key features, expected user actions, and expected system responses.',
          'Drafted the Functional Requirements for the Sales module by documenting its main features, user activities, and expected behavior.',
        ],
        photos: [{ caption: 'Orca Trece Functional Requirements Drafting' }],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'June 30, 2026',
        location: ORTIGAS,
        activities: [
          'Expanded the Functional Requirements for the Dashboard, Sales, CRM, and Inventory modules with detailed descriptions, user actions, expected responses, and outcomes.',
          'Encoded April sales records from Google Sheets into Odoo while carefully reviewing each entry for completeness and accuracy.',
        ],
        photos: [{ caption: 'Module Requirements & April Sales Encoding' }],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'July 01, 2026',
        location: ORTIGAS,
        activities: [
          'Completed the first draft of the Functional Requirements document for the Orca Trece project.',
          'Reviewed and organized the document to improve consistency, readability, and overall structure.',
          'Finalized the main sections including introduction, user roles, common system functions, and detailed requirements per major module.',
        ],
        photos: [{ caption: 'Orca Trece First Draft Completion' }],
      },
      Thursday: {
        day: 'Thursday',
        date: 'July 02, 2026',
        statusBadge: 'Holiday — Pasig Day',
        activities: ['No onsite internship duties — Pasig City Day Holiday.'],
        photos: [{ caption: 'Holiday — Pasig Day' }],
      },
      Friday: {
        day: 'Friday',
        date: 'July 03, 2026',
        location: ORTIGAS,
        activities: [
          'Participated in a brainstorming session for the BSB Quick Wins project covering objectives, possible features, user needs, and overall direction.',
          'Attended a project discussion with my supervisor to review progress, clarify documentation concerns, and align on next tasks.',
          'Encoded May sales records into Odoo while verifying accuracy against original source files.',
          'Tested assigned system tasks in OneDev and documented observations whenever corrections were needed.',
        ],
        photos: [{ caption: 'BSB Quick Wins Brainstorming & OneDev QA' }],
      },
    },
  },

  // ── WEEK 3 ───────────────────────────────────────────────────────────────
  {
    week: 3,
    code: 'W03',
    dateRange: 'Jul 06 – Jul 10, 2026',
    title: 'MACAS Sales Encoding & Peer Mentoring',
    summary: 'Encoded and verified MACAS May sales records in Odoo and onboarded a new fellow intern.',
    coverImage: '/ojt/w03-1.jpg',
    bentoVariant: 'gray',
    days: {
      Monday: {
        day: 'Monday',
        date: 'July 06, 2026',
        location: ORTIGAS,
        activities: [
          'Encoded sales records for the MACAS project into the Odoo system by transferring information from Google Sheets.',
          'Verified accuracy and completeness of every sales record including customer info, transaction details, quantities, prices, tax, and totals.',
          'Strengthened attention to detail by auditing each entry against the original source file.',
        ],
        photos: [
          { caption: 'MACAS Sales Encoding Workspace', imageUrl: '/ojt/w03-1.jpg' },
          { caption: 'Odoo Data Verification', imageUrl: '/ojt/w03-2.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'July 07, 2026',
        location: ORTIGAS,
        activities: [
          'Continued encoding remaining May sales records into the Odoo system with careful accuracy checks.',
          'Assisted a new intern in learning the basic workflow of Odoo by explaining navigation and common daily tasks.',
          'Shared daily work guidelines and demonstrated step-by-step procedures for completing assigned tasks.',
        ],
        photos: [
          { caption: 'Encoding May Sales in Odoo', imageUrl: '/ojt/w03-1.jpg' },
          { caption: 'Odoo Sales & Spreadsheet Verification', imageUrl: '/ojt/w03-2.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'July 08, 2026',
        location: ORTIGAS,
        activities: [
          'Continued encoding and reviewing remaining May sales records into Odoo.',
          'Verified customer and transaction details before saving by cross-checking with source spreadsheets.',
          'Audited completed sales entries to make sure zero details were missed.',
        ],
        photos: [
          { caption: 'Reviewing Sales Entries in Odoo', imageUrl: '/ojt/w03-2.jpg' },
          { caption: 'Sales Encoding & Cross-Checking', imageUrl: '/ojt/w03-1.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'July 09, 2026',
        location: ORTIGAS,
        activities: [
          'Continued encoding and reviewing the remaining May sales records into Odoo.',
          'Compared every customer and transaction entry against source sheets to guarantee accuracy.',
          'Performed a final verification pass over completed entries.',
        ],
        photos: [
          { caption: 'Final Sales Verification Pass', imageUrl: '/ojt/w03-2.jpg' },
          { caption: 'Odoo Sales Records', imageUrl: '/ojt/w03-1.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'July 10, 2026',
        statusBadge: 'On Leave',
        activities: ['Scheduled leave — no onsite duties recorded for July 10, 2026.'],
        photos: [{ caption: 'Scheduled Leave' }],
      },
    },
  },

  // ── WEEK 4 ───────────────────────────────────────────────────────────────
  {
    week: 4,
    code: 'W04',
    dateRange: 'Jul 13 – Jul 17, 2026',
    title: 'BSB Quick Wins Specs, Use Cases & QA',
    summary: 'Drafted BSB Quick Wins Functional Requirements & Use Case Diagram, fixed local setups, and tested OneDev tickets.',
    coverImage: '/ojt/w04-1.jpg',
    bentoVariant: 'gray',
    days: {
      Monday: {
        day: 'Monday',
        date: 'July 13, 2026',
        location: ORTIGAS,
        activities: [
          'Created the project overview for BSB Quick Wins by studying its purpose, objectives, scope, and target users.',
          'Drafted initial Functional Requirements for BSB Quick Wins covering major features, user roles, actions, and system responses.',
          'Resolved the local project setup issue for Orca Trece so the system ran properly on my workstation.',
          'Tested assigned OneDev tickets and documented verification results.',
        ],
        photos: [
          { caption: 'Working on Orca Trece & BSB Quick Wins Setup', imageUrl: '/ojt/w04-1.jpg' },
          { caption: 'Local Configuration & Terminal Debugging', imageUrl: '/ojt/w04-2.jpg' },
          { caption: 'OneDev Kanban Needs QA Board', imageUrl: '/ojt/w04-5.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'July 14, 2026',
        location: ORTIGAS,
        activities: [
          'Expanded the Functional Requirements for BSB Quick Wins with detailed module descriptions, user actions, responses, and outcomes.',
          'Configured and explored the BSB Quick Wins project locally by fixing setup issues and navigating each page.',
          'Continued testing assigned system tickets and documenting observations.',
        ],
        photos: [
          { caption: 'BSB Quick Wins Local Setup & App Testing', imageUrl: '/ojt/w04-2.jpg' },
          { caption: 'Workstation Documentation & QA', imageUrl: '/ojt/w04-1.jpg' },
          { caption: 'Checking Code & Setup Config', imageUrl: '/ojt/w04-6.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'July 15, 2026',
        location: ORTIGAS,
        activities: [
          'Continued resolving project setup issues for BSB Quick Wins until the local build became stable.',
          'Conceptualized the Use Case Diagram for BSB Quick Wins by identifying users, roles, and core activities.',
          'Completed remaining Orca Trece system testing tasks in OneDev.',
          'Revised and polished the Orca Trece Functional Requirements for clarity and readability.',
        ],
        photos: [
          { caption: 'BSB Quick Wins Use Case Diagram', imageUrl: '/ojt/w04-4.jpg' },
          { caption: 'Orca Trece CRM Pipeline QA', imageUrl: '/ojt/w04-3.jpg' },
          { caption: 'Local Project Troubleshooting', imageUrl: '/ojt/w04-2.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'July 16, 2026',
        location: ORTIGAS,
        activities: [
          'Continued testing remaining Orca Trece tasks and documenting QA findings.',
          'Started building the Use Case Diagram for BSB Quick Wins organizing user roles and system interactions.',
          'Revised Orca Trece Functional Requirements to align documentation with actual system behavior.',
        ],
        photos: [
          { caption: 'Testing Orca Trece CRM Pipeline', imageUrl: '/ojt/w04-3.jpg' },
          { caption: 'Designing BSB Quick Wins Use Case Diagram', imageUrl: '/ojt/w04-4.jpg' },
          { caption: 'OneDev Ticket Verification', imageUrl: '/ojt/w04-5.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'July 17, 2026',
        location: ORTIGAS,
        activities: [
          'Resolved remaining local setup configuration issues for BSB Quick Wins.',
          'Completed the first draft of BSB Quick Wins Functional Requirements ready for review.',
          'Completed the first version of the BSB Quick Wins Use Case Diagram.',
          'Tested tickets in the "Needs QA" column of the BSB Quick Wins Kanban board in OneDev and updated ticket statuses.',
        ],
        photos: [
          { caption: 'BSB Quick Wins OneDev Kanban Board', imageUrl: '/ojt/w04-5.jpg' },
          { caption: 'Debugging Local Project Configuration', imageUrl: '/ojt/w04-6.jpg' },
          { caption: 'Use Case Diagram Completion', imageUrl: '/ojt/w04-4.jpg' },
        ],
      },
    },
  },

  // ── WEEK 5 ───────────────────────────────────────────────────────────────
  {
    week: 5,
    code: 'W05',
    dateRange: 'Jul 20 – Jul 24, 2026',
    title: 'Goblin Tools Tech Report & MLM QA Prep',
    summary: 'Presented Goblin Tools tech report, drafted BIR Accreditation guide with co-intern Kass, and started Odoo MLM testing.',
    coverImage: '/ojt/w05-2.jpg',
    bentoVariant: 'white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'July 20, 2026',
        location: ORTIGAS,
        activities: [
          "Attended a project meeting with Ma'am Ari, Ma'am Mika, Ma'am Angelica, and co-intern Kass to review our newly assigned documentation project and take meeting minutes.",
          'Encoded June MACAS sales records into the Odoo Sales application.',
          'Tested assigned Orca Trece tickets in OneDev by comparing actual vs. expected outcomes and documenting remaining issues.',
        ],
        photos: [
          { caption: 'Testing Orca Trece Tickets in OneDev', imageUrl: '/ojt/w05-1.jpg' },
          { caption: 'Needs QA Kanban Verification', imageUrl: '/ojt/w05-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'July 21, 2026',
        location: ORTIGAS,
        activities: [
          'Attended the BSB Quick Wins project demo presented by fellow intern Sir Marco with Sir Lawrence and supervisors.',
          'Started researching and drafting the structured documentation for our newly assigned BIR Accreditation project with Kass.',
          'Presented my Technology Report on Goblin Tools to supervisors and fellow interns, demonstrating its productivity features and answering feedback questions.',
        ],
        photos: [
          { caption: 'Presenting Goblin Tools Technology Report', imageUrl: '/ojt/w05-2.jpg' },
          { caption: 'OneDev Ticket QA Review', imageUrl: '/ojt/w05-1.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'July 22, 2026',
        location: ORTIGAS,
        activities: [
          'Continued researching and writing my assigned sections of the BIR Accreditation documentation with Kass.',
          "Assigned by Sir Lawrence to test and evaluate the new MLM module; studied its background, use cases, and user stories to plan test cases.",
        ],
        photos: [
          { caption: 'Goblin Tools Tech Presentation', imageUrl: '/ojt/w05-2.jpg' },
          { caption: 'MLM Module & OneDev QA Prep', imageUrl: '/ojt/w05-3.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'July 23, 2026',
        location: ORTIGAS,
        activities: [
          'Attended the Daily Stand-up Meeting to share progress, ongoing activities, and blockers.',
          'Continued writing and refining assigned sections of the BIR Accreditation documentation.',
          'Started testing the newly developed MLM module in Odoo by seeding sample customers, products, inventory records, and invoices.',
        ],
        photos: [
          { caption: 'Odoo MLM Seeding & Testing', imageUrl: '/ojt/w05-1.jpg' },
          { caption: 'OneDev QA Board', imageUrl: '/ojt/w05-3.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'July 24, 2026',
        location: ORTIGAS,
        activities: [
          'Completed the first draft of the BIR Accreditation documentation (Introduction, Definitions, Prerequisites, Step-by-Step Guide, Process Flow Chart, FAQ, Contacts, Tips & Best Practices, Common Mistakes, and References).',
          'Tested new tickets in the Orca Trece "Needs QA" column in OneDev.',
          'Created a standardized test case template for testing the MLM module (scenarios, expected results, actual results, and remarks).',
        ],
        photos: [
          { caption: 'Orca Trece Needs QA Board Testing', imageUrl: '/ojt/w05-3.jpg' },
          { caption: 'Goblin Tools Tech Report Snapshot', imageUrl: '/ojt/w05-2.jpg' },
        ],
      },
    },
  },

  // ── WEEK 6 ───────────────────────────────────────────────────────────────
  {
    week: 6,
    code: 'W06',
    dateRange: 'Jul 27 – Jul 31, 2026',
    title: 'BIR Accreditation Presentation & Architecture',
    summary: 'Presented BIR Accreditation docs, built BSB Quick Wins API/DB/NFR specs & flowchart, and smoke-tested LIVE JZPB Odoo.',
    coverImage: '/ojt/w06-1.jpg',
    bentoVariant: 'white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'July 27, 2026',
        location: ORTIGAS,
        activities: [
          'Tested assigned "Needs QA" tickets for both Orca Trece and BSB Quick Wins in OneDev and resolved local setup issues.',
          'Conceptualized and created the system flowchart for BSB Quick Wins.',
          "Presented the BIR Accreditation documentation with co-intern Kass to Ma'am Mika, Ma'am Ari, and Ma'am Angelica and gathered revision feedback.",
          'Attended the Daily Stand-up Meeting to share QA and documentation updates.',
        ],
        photos: [
          { caption: 'Presenting BIR Accreditation Documentation', imageUrl: '/ojt/w06-1.jpg' },
          { caption: 'BSB Quick Wins Specs & Flowchart', imageUrl: '/ojt/w06-2.jpg' },
          { caption: 'JZPB Smoke Testing & QA', imageUrl: '/ojt/w06-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'July 28, 2026',
        location: ORTIGAS,
        activities: [
          'Attended Daily Stand-up and revised the GS Accreditation documentation with an Executive Summary and Project Overview.',
          'Created the File Architecture and API Specification documentation for the BSB Quick Wins project.',
          'Completed the first draft of Non-Functional Requirements (performance, security, reliability, usability).',
          'Created the Database Schema based on the ERD and completed the structured BSB Quick Wins system flowchart.',
        ],
        photos: [
          { caption: 'Drafting API Specs, Schema & NFRs', imageUrl: '/ojt/w06-2.jpg' },
          { caption: 'BIR Accreditation Presentation', imageUrl: '/ojt/w06-1.jpg' },
          { caption: 'QA Ticket Tracking', imageUrl: '/ojt/w06-5.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'July 29, 2026',
        location: ORTIGAS,
        activities: [
          'Mentored co-intern Kass on printing, photocopying, and troubleshooting the office printer.',
          'Performed smoke testing on the LIVE JZPB Odoo project and JZPB test database based on Sir Lawrence’s ticket checklist.',
          'Prepared, printed, and organized BIR Accreditation annex documents on Letter-size paper for submission.',
        ],
        photos: [
          { caption: 'Smoke Testing LIVE JZPB Odoo', imageUrl: '/ojt/w06-3.jpg' },
          { caption: 'Printing GS Accreditation Annexes', imageUrl: '/ojt/w06-4.jpg' },
          { caption: 'Ticket Verification & Docs', imageUrl: '/ojt/w06-5.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'July 30, 2026',
        location: ORTIGAS,
        activities: [
          'Attended the Daily Stand-up Meeting to report progress and blockers.',
          'Identified and assigned required BIR forms to appropriate team members based on roles and responsibilities.',
          'Continued testing assigned tickets from Sir Lawrence’s Google Sheets checklist and documented all findings.',
        ],
        photos: [
          { caption: 'Testing JZPB Tickets & BIR Form Mapping', imageUrl: '/ojt/w06-5.jpg' },
          { caption: 'LIVE JZPB Smoke Testing', imageUrl: '/ojt/w06-3.jpg' },
          { caption: 'Annex Printing & Prep', imageUrl: '/ojt/w06-4.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'July 31, 2026',
        statusBadge: 'On Leave',
        activities: ['Scheduled leave — no onsite duties recorded for July 31, 2026.'],
        photos: [{ caption: 'Scheduled Leave' }],
      },
    },
  },

  // ── WEEK 7 ───────────────────────────────────────────────────────────────
  {
    week: 7,
    code: 'W07',
    dateRange: 'Aug 03 – Aug 07, 2026',
    title: 'BIR Matrix, JZPB Iteration & MLM QA',
    summary: 'Finalized GS BIR Accreditation docs & responsibility matrix, tested JZPB August Iteration, and authored MLM test cases.',
    coverImage: '/ojt/w07-1.jpg',
    bentoVariant: 'split-white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'August 03, 2026',
        location: ORTIGAS,
        activities: [
          'Updated my local copy of the Orca Trece project by pulling the latest changes from the team repository and resolving local run issues.',
          'Tested remaining assigned tickets for Orca Trece and BSB Quick Wins under the "Needs QA" column in OneDev.',
          'Completed the BIR Accreditation task by assigning required forms to appropriate team members and departments.',
          'Attended the Daily Stand-up Meeting to discuss progress, ongoing activities, and blockers.',
        ],
        photos: [
          { caption: 'Testing Orca Trece & BSB Quick Wins Tickets', imageUrl: '/ojt/w07-1.jpg' },
          { caption: 'BIR Forms Responsibility Matrix', imageUrl: '/ojt/w07-2.jpg' },
          { caption: 'JZPB August Iteration QA', imageUrl: '/ojt/w07-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'August 04, 2026',
        location: ORTIGAS,
        activities: [
          'Set up work accounts on the new PC assigned to me and verified access to all required files, systems, and daily tools.',
          'Revised, completed, and printed the Responsibility Matrix for the assigned BIR forms.',
        ],
        photos: [
          { caption: 'BIR Forms Responsibility Matrix on New PC', imageUrl: '/ojt/w07-2.jpg' },
          { caption: 'OneDev Needs QA Workspace', imageUrl: '/ojt/w07-1.jpg' },
          { caption: 'GS Accreditation Finalization', imageUrl: '/ojt/w07-3.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'August 05, 2026',
        location: ORTIGAS,
        activities: [
          'Created the polished, final version of the GS BIR Accreditation documentation ready to upload to Odoo.',
          'Tested assigned tickets under the JZPB August Iteration to verify that reported issues had been resolved.',
        ],
        photos: [
          { caption: 'Polishing GS BIR Docs & JZPB QA', imageUrl: '/ojt/w07-3.jpg' },
          { caption: 'MLM Module Testing', imageUrl: '/ojt/w07-4.jpg' },
          { caption: 'MACAS Invoice Reconciliation', imageUrl: '/ojt/w07-5.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'August 06, 2026',
        location: ORTIGAS,
        activities: [
          'Tested the Members functionalities of the MLM module, including enrolling existing contacts, member registration, genealogy, and sponsor changes.',
          'Created and completed corresponding test cases recording expected results, actual results, and testing observations.',
        ],
        photos: [
          { caption: 'Testing MLM Module & Writing Test Cases', imageUrl: '/ojt/w07-4.jpg' },
          { caption: 'JZPB August Iteration QA', imageUrl: '/ojt/w07-3.jpg' },
          { caption: 'BIR Matrix & Docs', imageUrl: '/ojt/w07-2.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'August 07, 2026',
        location: ORTIGAS,
        activities: [
          'Reviewed and updated May MACAS orders-to-invoice records to ensure total sales in Excel matched Odoo records.',
          'Attended the Daily Stand-up Meeting to discuss progress and blockers.',
          'Continued testing tickets under the JZPB August Iteration to verify issue resolutions.',
        ],
        photos: [
          { caption: 'MACAS Reconciliation & JZPB QA', imageUrl: '/ojt/w07-5.jpg' },
          { caption: 'MLM Module QA', imageUrl: '/ojt/w07-4.jpg' },
          { caption: 'OneDev Ticket Tracking', imageUrl: '/ojt/w07-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 8 ───────────────────────────────────────────────────────────────
  {
    week: 8,
    code: 'W08',
    dateRange: 'Aug 10 – Aug 14, 2026',
    title: 'Dealers Module, Credit Memos & MLM QA',
    summary: 'Uploaded GS Accreditation docs to CTO, tested Credit Memos, Dealers registration/promotions, and MLM Commissions.',
    coverImage: '/ojt/w08-1.jpg',
    bentoVariant: 'white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'August 10, 2026',
        location: ORTIGAS,
        activities: [
          'Finished editing the MACAS May sales report to ensure completeness and accuracy.',
          'Uploaded compiled GS Accreditation project documents to the CTO.',
          'Tested tickets in the JZPB August Iteration in OneDev and attended the Daily Stand-up Meeting.',
        ],
        photos: [
          { caption: 'GS Accreditation Upload & JZPB QA', imageUrl: '/ojt/w08-1.jpg' },
          { caption: 'Credit Memo & Return Rules Testing', imageUrl: '/ojt/w08-2.jpg' },
          { caption: 'Dealers Module Verification', imageUrl: '/ojt/w08-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'August 11, 2026',
        location: ORTIGAS,
        activities: [
          'Tested the Receiving Summary Report ticket to verify requested changes were implemented.',
          'Verified that Credit Memo (CM) could be applied as a payment method.',
          'Tested Return & Credit Memo rules and Sales Order tickets across different return scenarios.',
        ],
        photos: [
          { caption: 'Testing Credit Memo & Sales Order Rules', imageUrl: '/ojt/w08-2.jpg' },
          { caption: 'JZPB August Iteration QA', imageUrl: '/ojt/w08-1.jpg' },
          { caption: 'MLM Reporting & Commissions', imageUrl: '/ojt/w08-5.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'August 12, 2026',
        location: ORTIGAS,
        activities: [
          'Tested the dealer registration workflow and promotion process for BP, BD, and IBO levels in the Dealers module.',
          'Verified the Region field, all input fields, and all list views & available actions across the Dealers module.',
        ],
        photos: [
          { caption: 'Testing Dealers Module Registration & Promotions', imageUrl: '/ojt/w08-3.jpg' },
          { caption: 'JZPB Dealer Tickets QA', imageUrl: '/ojt/w08-4.jpg' },
          { caption: 'Credit Memo Testing', imageUrl: '/ojt/w08-2.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'August 13, 2026',
        location: ORTIGAS,
        activities: [
          'Attended a meeting regarding newly raised tickets for the JZPB project.',
          'Tested assigned tickets covering dealer entry, new dealer registration, Dealers List, and Region/State/Province address fields.',
        ],
        photos: [
          { caption: 'Testing JZPB Dealer Entry & Address Fields', imageUrl: '/ojt/w08-4.jpg' },
          { caption: 'Dealers Module Walkthrough', imageUrl: '/ojt/w08-3.jpg' },
          { caption: 'MLM Commission Plans QA', imageUrl: '/ojt/w08-5.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'August 14, 2026',
        location: ORTIGAS,
        activities: [
          'Continued testing MLM Commission list views, Members, Commission Plans, and Reporting while expanding MLM test cases.',
          'Attended the Daily Stand-up Meeting to share progress and challenges.',
          'Tested JZPB-Test and 8099 instances based on feedback provided by the JZPB client team.',
        ],
        photos: [
          { caption: 'MLM Commissions & JZPB-8099 Testing', imageUrl: '/ojt/w08-5.jpg' },
          { caption: 'Dealers List Verification', imageUrl: '/ojt/w08-4.jpg' },
          { caption: 'MACAS & JZPB QA', imageUrl: '/ojt/w08-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 9 ───────────────────────────────────────────────────────────────
  {
    week: 9,
    code: 'W09',
    dateRange: 'Aug 17 – Aug 21, 2026',
    title: 'BIR Annex F Testing & Client Interview',
    summary: 'Executed BIR Annex F compliance checks, filed detailed OneDev bug tickets, and interviewed the JZPB client onsite in Marikina.',
    coverImage: '/ojt/w09-1.jpg',
    bentoVariant: 'gray',
    days: {
      Monday: {
        day: 'Monday',
        date: 'August 17, 2026',
        location: ORTIGAS,
        activities: [
          'Planned and organized BIR Accreditation Annex F testing for the JZPB project.',
          'Started testing JZPB against BIR Annex F specifications and verified Automatic Commission Processing in the MLM module.',
          'Documented testing results and attended the Daily Stand-up Meeting.',
        ],
        photos: [
          { caption: 'BIR Annex F & Automatic Commission QA', imageUrl: '/ojt/w09-1.jpg' },
          { caption: 'Logging MLM Tickets in OneDev', imageUrl: '/ojt/w09-2.jpg' },
          { caption: 'Live Team Ticket Review', imageUrl: '/ojt/w09-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'August 18, 2026',
        location: ORTIGAS,
        activities: [
          'Tested the JZPB system against BIR Annex F requirements and recorded "Yes"/"No" results with remarks.',
          'Created detailed OneDev bug tickets for issues discovered in MLM Members Registration, Genealogy, and Commission Plans (documenting steps, expected vs. actual behavior).',
        ],
        photos: [
          { caption: 'Creating OneDev Tickets for MLM & Annex F', imageUrl: '/ojt/w09-2.jpg' },
          { caption: 'BIR Annex F Specifications Check', imageUrl: '/ojt/w09-1.jpg' },
          { caption: 'Updating Test Case Screenshots', imageUrl: '/ojt/w09-3.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'August 19, 2026',
        location: ORTIGAS,
        activities: [
          'Attended Daily Stand-up and updated MLM module tickets in OneDev with actual results and supporting screenshots.',
          'Tested newly raised JZPB feedback tickets and joined a team resolution meeting.',
          'Navigated the live system during the meeting to test each ticket and verify implemented changes with the team.',
        ],
        photos: [
          { caption: 'Navigating & Verifying JZPB Tickets Live', imageUrl: '/ojt/w09-3.jpg' },
          { caption: 'Documenting MLM Issues', imageUrl: '/ojt/w09-2.jpg' },
          { caption: 'BIR Annex F Testing', imageUrl: '/ojt/w09-1.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'August 20, 2026',
        location: MARIKINA,
        activities: [
          'Visited the JZPB client team onsite in Marikina City to interview users about Odoo issues, bugs, and open tickets.',
          'Interviewed the JZPB team regarding Odoo workflows they were unfamiliar with.',
          'Documented all client-reported issues and business processes gathered during the interview.',
        ],
        photos: [
          { caption: 'Client Interview Prep & Ticket Sync', imageUrl: '/ojt/w09-3.jpg' },
          { caption: 'Issue Documentation in OneDev', imageUrl: '/ojt/w09-2.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'August 21, 2026',
        statusBadge: 'Holiday — Ninoy Aquino Day',
        activities: ['No onsite internship duties — Ninoy Aquino Day Holiday.'],
        photos: [{ caption: 'Holiday — Ninoy Aquino Day' }],
      },
    },
  },

  // ── WEEK 10 ──────────────────────────────────────────────────────────────
  {
    week: 10,
    code: 'W10',
    dateRange: 'Aug 24 – Aug 28, 2026',
    title: 'JZPB Go-Live Preparation & Triage',
    summary: 'Joined onsite Go-Live Prep in Marikina, organized client requests across Sales/Purchase/Inventory/Invoicing, and filed OneDev tickets.',
    coverImage: '/ojt/w10-1.jpg',
    bentoVariant: 'gray',
    days: {
      Monday: {
        day: 'Monday',
        date: 'August 24, 2026',
        location: MARIKINA,
        activities: [
          'Attended the JZPB Marikina Go-Live Preparation meeting ahead of the August 30 launch.',
          'Interviewed the JZPB client team on Odoo bugs, tickets, and unfamiliar operational workflows.',
          'Documented all reported issues, processes, and requested changes from the client.',
        ],
        photos: [
          { caption: 'Organizing Go-Live Issues & Tickets', imageUrl: '/ojt/w10-1.jpg' },
          { caption: 'Multi-Module Pre-Launch Testing', imageUrl: '/ojt/w10-2.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'August 25, 2026',
        statusBadge: 'No Onsite Schedule',
        activities: ['No scheduled internship activities recorded for August 25, 2026 (N/A).'],
        photos: [{ caption: 'No Onsite Schedule' }],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'August 26, 2026',
        location: MARIKINA,
        activities: [
          'Attended the follow-up Go-Live Preparation meeting at JZPB Marikina.',
          'Recorded client-raised issues, change requests, and additional requirements, and wrote meeting minutes with decisions and action items.',
          'Tested several OneDev tickets marked "Needs QA" from Monday’s meeting.',
        ],
        photos: [
          { caption: 'Go-Live Ticket Triage in OneDev', imageUrl: '/ojt/w10-1.jpg' },
          { caption: 'Module Verification Before Launch', imageUrl: '/ojt/w10-2.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'August 27, 2026',
        location: ORTIGAS,
        activities: [
          'Tested assigned OneDev tickets covering Dealers and Dealers Module reports.',
          'Categorized and organized all issues and requests gathered from the Go-Live Prep meeting across Sales, Purchase, and Invoicing modules.',
          'Created and posted all documented client issues and requests as structured tickets in OneDev.',
        ],
        photos: [
          { caption: 'Posting Categorized Go-Live Tickets in OneDev', imageUrl: '/ojt/w10-1.jpg' },
          { caption: 'Pre-Launch QA Pass', imageUrl: '/ojt/w10-2.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'August 28, 2026',
        location: ORTIGAS,
        activities: [
          'Categorized and organized all Inventory Module issues and requests from the Go-Live Preparation meeting.',
          'Tested OneDev tickets across Sales & Reports, List Views, Purchase & Reports, and Invoicing (Credit Notes, Accountability, NPIS, Maturity, Total Payments & Reports).',
        ],
        photos: [
          { caption: 'Testing Sales, Purchase, Inventory & Invoicing', imageUrl: '/ojt/w10-2.jpg' },
          { caption: 'Go-Live Issue Tracking', imageUrl: '/ojt/w10-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 11 ──────────────────────────────────────────────────────────────
  {
    week: 11,
    code: 'W11',
    dateRange: 'Aug 31 – Sep 04, 2026',
    title: 'Module Demos & Manual Verification',
    summary: 'Presented and manually tested Dealers, Sales, Purchase, Inventory, and Invoicing tickets with the team.',
    coverImage: '/ojt/w11-1.jpg',
    bentoVariant: 'gray',
    days: {
      Monday: {
        day: 'Monday',
        date: 'August 31, 2026',
        statusBadge: 'Holiday — National Heroes Day',
        activities: ['No onsite internship duties — National Heroes Day Holiday.'],
        photos: [{ caption: 'Holiday — National Heroes Day' }],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'September 01, 2026',
        statusBadge: 'On Leave — Enrollment',
        activities: ['On academic leave for university enrollment.'],
        photos: [{ caption: 'On Leave — Enrollment' }],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'September 02, 2026',
        location: ORTIGAS,
        activities: [
          'Tested assigned OneDev tickets and created new tickets from Inventory Sheets observations.',
          'Presented completed tickets for the Dealers, Sales, and Purchase modules and manually tested each implemented feature live during team discussion.',
        ],
        photos: [
          { caption: 'Presenting & Testing Dealers, Sales & Purchase', imageUrl: '/ojt/w11-1.jpg' },
          { caption: 'Inventory Module Walkthrough', imageUrl: '/ojt/w11-2.jpg' },
          { caption: 'Invoicing & Reports QA', imageUrl: '/ojt/w11-3.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'September 03, 2026',
        location: ORTIGAS,
        activities: [
          'Attended the Daily Stand-up Meeting to discuss progress and challenges.',
          'Tested assigned OneDev tickets and logged new Inventory Sheets tickets.',
          'Presented completed Inventory module tickets and manually verified implemented changes with the team.',
        ],
        photos: [
          { caption: 'Presenting & Testing Inventory Module Tickets', imageUrl: '/ojt/w11-2.jpg' },
          { caption: 'Dealers & Sales Demo', imageUrl: '/ojt/w11-1.jpg' },
          { caption: 'Sales & Invoicing QA', imageUrl: '/ojt/w11-3.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'September 04, 2026',
        location: ORTIGAS,
        activities: [
          'Tested assigned OneDev tickets for Sales & Reports, List Views, and newly created Purchase & Reports.',
          'Verified Invoicing Module fixes covering Credit Notes, Accountability, NPIS, Maturity, Total Payments, and related reports.',
        ],
        photos: [
          { caption: 'Testing Sales, Purchase & Invoicing Tickets', imageUrl: '/ojt/w11-3.jpg' },
          { caption: 'Inventory QA Review', imageUrl: '/ojt/w11-2.jpg' },
          { caption: 'Team Ticket Presentation', imageUrl: '/ojt/w11-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 12 ──────────────────────────────────────────────────────────────
  {
    week: 12,
    code: 'W12',
    dateRange: 'Sep 07 – Sep 11, 2026',
    title: 'Test Automation & Mentoring Junior Interns',
    summary: 'Started studying Robot Framework, Selenium & Playwright, mentored a junior intern, and authored JZPB dealer training manual.',
    coverImage: '/ojt/w12-1.jpg',
    bentoVariant: 'split-red',
    days: {
      Monday: {
        day: 'Monday',
        date: 'September 07, 2026',
        location: ORTIGAS,
        activities: [
          'Began studying Robot Framework, Selenium, and Playwright to learn modern test automation tools.',
          'Oriented and mentored the new intern on Odoo workflows, module purposes, software testing practices, and Odoo account setup.',
        ],
        photos: [
          { caption: 'Mentoring New Intern & Studying Automation Tools', imageUrl: '/ojt/w12-1.jpg' },
          { caption: 'Live JZPB Smoke Testing', imageUrl: '/ojt/w12-2.jpg' },
          { caption: 'Odoo Modules & OneDev Walkthrough', imageUrl: '/ojt/w12-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'September 08, 2026',
        location: ORTIGAS,
        activities: [
          'Conducted smoke testing on the live JZPB Odoo production environment and verified remaining "Needs QA" tickets in OneDev.',
          'Mentored my junior intern on smoke testing and how Odoo modules connect in daily operations.',
          'Continued studying Robot Framework, Selenium, and Playwright.',
        ],
        photos: [
          { caption: 'Live JZPB Smoke Testing & Mentoring', imageUrl: '/ojt/w12-2.jpg' },
          { caption: 'Automation Study & Onboarding', imageUrl: '/ojt/w12-1.jpg' },
          { caption: 'Testing pink_10 Database', imageUrl: '/ojt/w12-4.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'September 09, 2026',
        location: ORTIGAS,
        activities: [
          'Assisted the new intern with OneDev account setup and mentored him across Sales, Purchase, Inventory, and Invoicing modules.',
          'Tested assigned OneDev tickets, verified JZPB data formatting consistency, and improved ticket descriptions for clarity.',
          'Continued studying Robot Framework, Selenium, and Playwright.',
        ],
        photos: [
          { caption: 'Odoo Module Mentoring & OneDev QA', imageUrl: '/ojt/w12-3.jpg' },
          { caption: 'Live Smoke Testing', imageUrl: '/ojt/w12-2.jpg' },
          { caption: 'Playwright + Robot Framework Practice', imageUrl: '/ojt/w12-5.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'September 10, 2026',
        location: ORTIGAS,
        activities: [
          'Tested the new pink_10 database and new "Needs QA" Kanban tickets in OneDev.',
          'Guided the new intern through everyday Odoo testing workflows.',
          'Continued studying Robot Framework, Selenium, and Playwright.',
        ],
        photos: [
          { caption: 'Testing New pink_10 Database & QA', imageUrl: '/ojt/w12-4.jpg' },
          { caption: 'OneDev Ticket Verification', imageUrl: '/ojt/w12-3.jpg' },
          { caption: 'Playwright & Manual Writing', imageUrl: '/ojt/w12-5.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'September 11, 2026',
        location: ORTIGAS,
        activities: [
          'Tested new "Needs QA" tickets in OneDev.',
          'Watched tutorials and practiced hands-on automation workflows combining Playwright with Robot Framework.',
          'Created a step-by-step training manual for JZPB explaining how to register a new dealer in Odoo.',
        ],
        photos: [
          { caption: 'Practicing Playwright + Robot Framework & JZPB Manual', imageUrl: '/ojt/w12-5.jpg' },
          { caption: 'pink_10 Database Testing', imageUrl: '/ojt/w12-4.jpg' },
          { caption: 'Mentoring & Onboarding', imageUrl: '/ojt/w12-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 13 ──────────────────────────────────────────────────────────────
  {
    week: 13,
    code: 'W13',
    dateRange: 'Sep 14 – Sep 18, 2026',
    title: 'JZPB Training Manuals & Pricelist QA',
    summary: 'Built Scribe & Odoo training manuals for JZPB, tested discounts & pricelists, uploaded module icons, and mentored new interns.',
    coverImage: '/ojt/w13-1.jpg',
    bentoVariant: 'white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'September 14, 2026',
        location: ORTIGAS,
        activities: [
          'Attended Daily Stand-up and onboarded new interns to Luna Odoo (Knowledge, Discuss, To Do, Timesheets), OneDev, and BSB Quick Wins.',
          'Continued building the JZPB Training Manual using Scribe focusing on step-by-step Sales Order creation.',
          'Tested new "Needs QA" tickets in OneDev and taught new interns our QA testing workflow.',
        ],
        photos: [
          { caption: 'Onboarding Interns & Scribe Training Manual', imageUrl: '/ojt/w13-1.jpg' },
          { caption: 'Pricelist & Discount Computation QA', imageUrl: '/ojt/w13-2.jpg' },
          { caption: 'Writing Odoo Step-by-Step Manuals', imageUrl: '/ojt/w13-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'September 15, 2026',
        statusBadge: 'On Leave — Classes',
        activities: ['On academic leave to attend university classes.'],
        photos: [{ caption: 'On Leave — University Classes' }],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'September 16, 2026',
        location: ORTIGAS,
        activities: [
          'Continued testing assigned OneDev tickets covering marked-down products, discounts, and Sales Orders.',
          'Verified IBO, BD, and BP product price lists and discount computations for accuracy.',
          'Uploaded updated module icons to both the JZPB-8099 database and the live database.',
        ],
        photos: [
          { caption: 'Testing Pricelists, Discounts & Uploading Icons', imageUrl: '/ojt/w13-2.jpg' },
          { caption: 'JZPB Manual Creation', imageUrl: '/ojt/w13-3.jpg' },
          { caption: 'Intern Mentoring & QA', imageUrl: '/ojt/w13-4.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'September 17, 2026',
        location: ORTIGAS,
        activities: [
          'Continued testing assigned OneDev tickets.',
          'Authored step-by-step JZPB Odoo training manuals for: (1) registering a new dealer & exporting dealer lists, (2) adding product inventory, and (3) creating, processing, and paying invoices.',
        ],
        photos: [
          { caption: 'Creating JZPB Odoo Training Manuals', imageUrl: '/ojt/w13-3.jpg' },
          { caption: 'Report Export Manual & Mentoring', imageUrl: '/ojt/w13-4.jpg' },
          { caption: 'Pricelist Verification', imageUrl: '/ojt/w13-2.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'September 18, 2026',
        location: ORTIGAS,
        activities: [
          'Attended Daily Stand-up and oriented/mentored the new intern on Odoo modules and hands-on ticket testing.',
          'Created a step-by-step JZPB training manual explaining how to export reports in Odoo.',
        ],
        photos: [
          { caption: 'Mentoring New Intern & Report Export Guide', imageUrl: '/ojt/w13-4.jpg' },
          { caption: 'Odoo Training Manuals', imageUrl: '/ojt/w13-3.jpg' },
          { caption: 'Luna Odoo Onboarding', imageUrl: '/ojt/w13-1.jpg' },
        ],
      },
    },
  },

  // ── WEEK 14 ──────────────────────────────────────────────────────────────
  {
    week: 14,
    code: 'W14',
    dateRange: 'Sep 21 – Sep 25, 2026',
    title: 'Automation Demo & Post-Mortem Report',
    summary: 'Planned Odoo Playwright + Robot Framework automation with Sir Lawrence, presented Automation Testing & final Post-Mortem report.',
    coverImage: '/ojt/w14-1.jpg',
    bentoVariant: 'white',
    days: {
      Monday: {
        day: 'Monday',
        date: 'September 21, 2026',
        location: ORTIGAS,
        activities: [
          'Attended Daily Stand-up, continued MLM module testing, and guided new interns through manual testing on live tickets.',
          'Brainstormed with fellow interns on how AI features could be integrated into the Orca Trece project.',
          'Continued studying Robot Framework + Playwright and brainstormed with Sir Lawrence on applying automated testing to Odoo.',
        ],
        photos: [
          { caption: 'Planning Odoo Automation & AI Brainstorming', imageUrl: '/ojt/w14-1.jpg' },
          { caption: 'Robot Framework + Playwright Study', imageUrl: '/ojt/w14-2.jpg' },
          { caption: 'BIR Odoo 19 Update & Intern Review', imageUrl: '/ojt/w14-3.jpg' },
        ],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'September 22, 2026',
        location: ORTIGAS,
        activities: [
          'Continued studying and practicing automated test execution using Robot Framework with Playwright.',
          'Continued testing MLM Module features to verify expected behavior.',
        ],
        photos: [
          { caption: 'Practicing Robot Framework & Playwright', imageUrl: '/ojt/w14-2.jpg' },
          { caption: 'MLM Testing & Automation Planning', imageUrl: '/ojt/w14-1.jpg' },
          { caption: 'Automation Scripting Session', imageUrl: '/ojt/w14-4.jpg' },
        ],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'September 23, 2026',
        location: ORTIGAS,
        activities: [
          'Continued studying automation testing using Robot Framework with Playwright.',
          'Coached new interns by letting them test an actual ticket independently first, then reviewing their steps and sharing more effective QA techniques.',
          'Presented updates on my BIR Accreditation documentation for Odoo 19.',
        ],
        photos: [
          { caption: 'Reviewing Intern QA Tickets & BIR Odoo 19 Docs', imageUrl: '/ojt/w14-3.jpg' },
          { caption: 'Automation Practice', imageUrl: '/ojt/w14-2.jpg' },
          { caption: 'Technical Reports & Scripting', imageUrl: '/ojt/w14-4.jpg' },
        ],
      },
      Thursday: {
        day: 'Thursday',
        date: 'September 24, 2026',
        location: ORTIGAS,
        activities: [
          'Continued preparing and testing automation scripts using Robot Framework with Playwright.',
          'Attended the Technical Reports presentation of the new intern in the conference room.',
        ],
        photos: [
          { caption: 'Automation Testing Prep & Technical Reports', imageUrl: '/ojt/w14-4.jpg' },
          { caption: 'BIR Odoo 19 Presentation Prep', imageUrl: '/ojt/w14-3.jpg' },
          { caption: 'Playwright Practice', imageUrl: '/ojt/w14-2.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'September 25, 2026',
        location: ORTIGAS,
        activities: [
          'Attended Daily Stand-up and built a test website in Odoo to verify that website messages reflected properly in CRM.',
          'Presented my Automation Testing demo (Robot Framework + Playwright) to the team.',
          'Presented my Internship Post-Mortem Report reflecting on overall outcomes, challenges overcome, wins, and key lessons learned.',
        ],
        photos: [
          { caption: 'Automation Testing & Post-Mortem Presentation', imageUrl: '/ojt/w14-4.jpg' },
          { caption: 'Odoo Website-to-CRM Verification', imageUrl: '/ojt/w14-1.jpg' },
          { caption: 'Final QA & Mentorship Wrap-Up', imageUrl: '/ojt/w14-3.jpg' },
        ],
      },
    },
  },

  // ── WEEK 15 ──────────────────────────────────────────────────────────────
  {
    week: 15,
    code: 'W15',
    dateRange: 'Sep 28 – Oct 02, 2026',
    title: 'Final Turnover & OJT Completion',
    summary: 'Final stand-up, complete handover of BSB Quick Wins & BIR Accreditation docs, and farewell photo with the Golden Suntec team!',
    coverImage: '/ojt/w15-1.jpg',
    bentoVariant: 'rio-red',
    days: {
      Monday: {
        day: 'Monday',
        date: 'September 28, 2026',
        statusBadge: 'On Leave',
        activities: ['Scheduled leave — no onsite duties recorded for September 28, 2026.'],
        photos: [{ caption: 'Golden Suntec Solutions Team Farewell', imageUrl: '/ojt/w15-1.jpg' }],
      },
      Tuesday: {
        day: 'Tuesday',
        date: 'September 29, 2026',
        statusBadge: 'On Leave',
        activities: ['Scheduled leave — no onsite duties recorded for September 29, 2026.'],
        photos: [{ caption: 'Golden Suntec Solutions Team Farewell', imageUrl: '/ojt/w15-1.jpg' }],
      },
      Wednesday: {
        day: 'Wednesday',
        date: 'September 30, 2026',
        statusBadge: 'On Leave',
        activities: ['Scheduled leave — no onsite duties recorded for September 30, 2026.'],
        photos: [{ caption: 'Golden Suntec Solutions Team Farewell', imageUrl: '/ojt/w15-1.jpg' }],
      },
      Thursday: {
        day: 'Thursday',
        date: 'October 01, 2026',
        location: ORTIGAS,
        activities: [
          'Attended my final Daily Stand-up Meeting with the Golden Suntec Solutions team.',
          'Finalized all required internship documents including Weekly Progress Reports and Daily Time Record (DTR).',
          'Turned over completed documentation including the BSB Quick Wins Functional Requirements and BIR Accreditation documentation.',
          'Completed clean turnover of all ongoing projects and QA tasks handled throughout my 15-week internship.',
        ],
        photos: [
          { caption: 'Golden Suntec Solutions Team — Final Day Turnover!', imageUrl: '/ojt/w15-1.jpg' },
        ],
      },
      Friday: {
        day: 'Friday',
        date: 'October 02, 2026',
        statusBadge: 'End of OJT — Completed!',
        activities: [
          'Successfully completed my 15-week OJT Internship at Golden Suntec Solutions as a Quality Assurance Tester & Project Manager Intern!',
        ],
        photos: [
          { caption: 'OJT Completed — Golden Suntec Solutions Team', imageUrl: '/ojt/w15-1.jpg' },
        ],
      },
    },
  },
]
