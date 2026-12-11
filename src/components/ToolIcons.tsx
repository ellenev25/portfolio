import type { SVGProps } from 'react'
import {
  SiApachejmeter,
  SiAsana,
  SiCypress,
  SiFramer,
  SiGithub,
  SiHtml5,
  SiJest,
  SiJira,
  SiNotion,
  SiPostman,
  SiReact,
  SiSelenium,
  SiTailwindcss,
  SiTestrail,
  SiTrello,
  SiTypescript,
} from 'react-icons/si'

type IconProps = SVGProps<SVGSVGElement>

/**
 * Original-color brand icons for every tool in TOOLKIT_BANDS.
 * Uses authentic official brand colors and multi-color vector marks
 * (Figma, Slack, Python, Vite, Chrome DevTools, Playwright, Adobe, Canva, ClickUp, Miro, etc.).
 */
export function ToolIcon({
  name,
  className = 'h-7 w-7',
}: {
  name: string
  className?: string
}) {
  const props: IconProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
    'aria-hidden': true,
  }

  switch (name) {
    // ── Project Management Tools ──────────────────────────────────────────
    case 'Jira':
      return <SiJira className={className} color="#2684FF" aria-hidden="true" />

    case 'Trello':
      return <SiTrello className={className} color="#0052CC" aria-hidden="true" />

    case 'Notion':
      return <SiNotion className={className} color="#111111" aria-hidden="true" />

    case 'Asana':
      return <SiAsana className={className} color="#F06A6A" aria-hidden="true" />

    case 'ClickUp':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="clickup-top" x1="4" y1="5" x2="20" y2="13" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF02F0" />
              <stop offset="100%" stopColor="#FFC800" />
            </linearGradient>
            <linearGradient id="clickup-bottom" x1="5" y1="16" x2="19" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8930FD" />
              <stop offset="100%" stopColor="#49CCF9" />
            </linearGradient>
          </defs>
          <path
            d="M4.5 11.2 12 4.5l7.5 6.7-2.2 2.5L12 8.9l-5.3 4.8-2.2-2.5Z"
            fill="url(#clickup-top)"
          />
          <path
            d="M5.2 16.2c1.8 2.1 4.2 3.3 6.8 3.3s5-1.2 6.8-3.3l-2.3-2c-1.2 1.4-2.8 2.1-4.5 2.1s-3.3-.7-4.5-2.1l-2.3 2Z"
            fill="url(#clickup-bottom)"
          />
        </svg>
      )

    case 'Miro':
      return (
        <svg {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FFD02F" />
          <path
            d="M6.2 17.8V6.8h2.2l2.1 3.6 1.5-3.6h2.2l2 3.6 1.4-3.6h1.6L16.8 17.8h-2l1.6-6.9-2.2 3.5-1.6-2.8-1.5 6.2H9.1l1.5-6.6-2.2 3.2-1 3.4H6.2Z"
            fill="#050038"
          />
        </svg>
      )

    case 'Slack':
      return (
        <svg {...props}>
          <path
            d="M6.2 14.4a1.9 1.9 0 1 1-1.9-1.9h1.9v1.9Zm.95 0a1.9 1.9 0 1 1 3.8 0v4.75a1.9 1.9 0 1 1-3.8 0V14.4Z"
            fill="#E01E5A"
          />
          <path
            d="M9.6 6.2a1.9 1.9 0 1 1 1.9-1.9v1.9H9.6Zm0 .95a1.9 1.9 0 1 1 0 3.8H4.85a1.9 1.9 0 1 1 0-3.8H9.6Z"
            fill="#36C5F0"
          />
          <path
            d="M17.8 9.6a1.9 1.9 0 1 1 1.9 1.9h-1.9V9.6Zm-.95 0a1.9 1.9 0 1 1-3.8 0V4.85a1.9 1.9 0 1 1 3.8 0V9.6Z"
            fill="#2EB67D"
          />
          <path
            d="M14.4 17.8a1.9 1.9 0 1 1-1.9 1.9v-1.9h1.9Zm0-.95a1.9 1.9 0 1 1 0-3.8h4.75a1.9 1.9 0 1 1 0 3.8H14.4Z"
            fill="#ECB22E"
          />
        </svg>
      )

    case 'MS Project':
      return (
        <svg {...props}>
          <rect x="13" y="4" width="8.5" height="16" rx="2" fill="#33C481" />
          <rect x="15.5" y="7" width="4.5" height="2" rx="1" fill="#185C37" opacity="0.65" />
          <rect x="15.5" y="11" width="4.5" height="2" rx="1" fill="#185C37" opacity="0.8" />
          <rect x="15.5" y="15" width="3.2" height="2" rx="1" fill="#185C37" opacity="0.6" />
          <rect x="2.5" y="4.5" width="12" height="15" rx="2.2" fill="#217346" />
          <path
            d="M6.4 15.6V8.4h2.9c1.6 0 2.6.9 2.6 2.3 0 1.4-1 2.3-2.6 2.3H8v2.6H6.4ZM8 11.6h1.2c.7 0 1.1-.3 1.1-.9 0-.6-.4-.9-1.1-.9H8v1.8Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    // ── Creative Tools ────────────────────────────────────────────────────
    case 'Figma':
      return (
        <svg {...props}>
          <path d="M8.5 2.5H12v6H8.5a3 3 0 0 1 0-6Z" fill="#F24E1E" />
          <path d="M12 2.5h3.5a3 3 0 0 1 0 6H12v-6Z" fill="#FF7262" />
          <path d="M8.5 8.5H12v6H8.5a3 3 0 0 1 0-6Z" fill="#A259FF" />
          <circle cx="15" cy="11.5" r="3" fill="#1ABCFE" />
          <path d="M8.5 14.5H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
        </svg>
      )

    case 'Canva':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="canva-bg" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.6" fill="url(#canva-bg)" />
          <path
            d="M15.6 14.3c-.6 1.3-1.8 2.4-3.6 2.4-2.3 0-3.7-1.8-3.7-4.3 0-2.9 1.9-5.1 4.4-5.1 1.4 0 2.4.7 2.4 1.8 0 .8-.5 1.3-1.2 1.3-.6 0-1-.4-1-.9 0-.3.1-.5.2-.7-.2-.1-.5-.2-.8-.2-1.4 0-2.3 1.5-2.3 3.7 0 1.8.8 2.9 2.1 2.9 1 0 1.8-.6 2.3-1.5l1.2.6Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'Illustrator':
      return (
        <svg {...props}>
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="4.2" fill="#330000" />
          <path
            d="M7.1 16.4 9.6 8h1.9l2.5 8.4h-1.7l-.5-1.9H9.3l-.5 1.9H7.1Zm2.6-3.3h1.7l-.85-3.1-.85 3.1Zm5.6 3.3v-6h1.6v6h-1.6Zm.8-7.1a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9Z"
            fill="#FF9A00"
          />
        </svg>
      )

    case 'Photoshop':
      return (
        <svg {...props}>
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="4.2" fill="#001E36" />
          <path
            d="M6.7 16.4V8h3c1.8 0 2.9 1 2.9 2.6 0 1.6-1.1 2.6-2.9 2.6H8.3v3.2H6.7Zm1.6-4.6h1.3c.8 0 1.3-.4 1.3-1.2 0-.8-.5-1.2-1.3-1.2H8.3v2.4Zm7.4 4.8c-1.4 0-2.4-.6-2.6-1.8l1.4-.3c.1.6.6.9 1.3.9.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.7l-.7-.1c-1.3-.2-2-.8-2-1.9 0-1.2 1-2 2.4-2 1.3 0 2.2.6 2.4 1.6l-1.4.3c-.1-.5-.5-.7-1-.7-.5 0-.9.2-.9.6 0 .3.3.5 1 .6l.7.1c1.4.2 2.1.8 2.1 1.9 0 1.3-1 2.1-2.6 2.1Z"
            fill="#31A8FF"
          />
        </svg>
      )

    case 'Adobe XD':
      return (
        <svg {...props}>
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="4.2" fill="#470137" />
          <path
            d="M6.3 16.4 8.9 12 6.5 8h1.8l1.6 2.8L11.5 8h1.8l-2.4 4 2.5 4.4h-1.8l-1.7-3-1.7 3H6.3Zm10 .1c-1.5 0-2.6-1.2-2.6-3.1 0-1.9 1.1-3.1 2.6-3.1.8 0 1.4.3 1.7.9V7.6h1.6v8.8H18v-.8c-.3.6-.9.9-1.7.9Zm.4-1.3c.8 0 1.3-.7 1.3-1.8s-.5-1.8-1.3-1.8-1.3.7-1.3 1.8.5 1.8 1.3 1.8Z"
            fill="#FF61F6"
          />
        </svg>
      )

    case 'Framer':
      return <SiFramer className={className} color="#0055FF" aria-hidden="true" />

    case 'Procreate':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="procreate-feather" x1="5" y1="19" x2="20" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6C63FF" />
              <stop offset="35%" stopColor="#00C2FF" />
              <stop offset="68%" stopColor="#FF9F1C" />
              <stop offset="100%" stopColor="#FF2E88" />
            </linearGradient>
          </defs>
          <path
            d="M19.5 4.2c-4.5.4-8.8 3.2-11.6 7.5-1.1 1.7-1.9 3.6-2.4 5.5-.3 1.1.7 2 1.8 1.6 2-.7 4-1.9 5.7-3.4 3.4-3 5.9-7 6.8-10.6.1-.4-.1-.6-.3-.6Z"
            fill="url(#procreate-feather)"
          />
          <path
            d="M6.5 17.8c2.6-2.4 6.2-5.9 10.6-10.3"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'CapCut':
      return (
        <svg {...props}>
          <path
            d="M4.2 6.8A1.8 1.8 0 0 1 6 5h8.2a1.8 1.8 0 0 1 1.4.7l4.4 5.8a.8.8 0 0 1 0 1l-4.4 5.8a1.8 1.8 0 0 1-1.4.7H6a1.8 1.8 0 0 1-1.8-1.8v-2.1l3.6-3.1-3.6-3.1V6.8Z"
            stroke="#111111"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 9.2 14.2 15M14.2 9 6.5 14.8"
            stroke="#111111"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      )

    // ── Quality Assurance ─────────────────────────────────────────────────
    case 'Postman':
      return <SiPostman className={className} color="#FF6C37" aria-hidden="true" />

    case 'Selenium':
      return <SiSelenium className={className} color="#43B02A" aria-hidden="true" />

    case 'Cypress':
      return <SiCypress className={className} color="#17202C" aria-hidden="true" />

    case 'Playwright':
      return (
        <svg {...props}>
          <path
            d="M2.8 6.8c2.6-.9 5.6-.9 8.2 0v4.8c0 2.8-1.8 5-4.1 5.7-2.3-.7-4.1-2.9-4.1-5.7V6.8Z"
            fill="#E2574C"
          />
          <circle cx="5.4" cy="10.2" r="0.8" fill="#FFFFFF" />
          <circle cx="8.3" cy="10.2" r="0.8" fill="#FFFFFF" />
          <path
            d="M5.4 13.4c.7-.6 2.1-.6 2.9 0"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M11.6 7.5c2.9-1 6.3-1 9.4 0v5.3c0 3.1-2.1 5.7-4.7 6.5-2.6-.8-4.7-3.4-4.7-6.5V7.5Z"
            fill="#2EAD33"
          />
          <circle cx="14.6" cy="10.8" r="0.85" fill="#FFFFFF" />
          <circle cx="17.9" cy="10.8" r="0.85" fill="#FFFFFF" />
          <path
            d="M14.3 13.7c.9.9 3 .9 3.9 0"
            stroke="#FFFFFF"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Jest':
      return <SiJest className={className} color="#C21325" aria-hidden="true" />

    case 'TestRail':
      return <SiTestrail className={className} color="#65C179" aria-hidden="true" />

    case 'JMeter':
      return <SiApachejmeter className={className} color="#D22128" aria-hidden="true" />

    case 'DevTools':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" fill="#34A853" />
          <path d="M12 2.5A9.5 9.5 0 0 1 20.23 7.25H12a4.75 4.75 0 0 0-4.11 2.38L3.77 7.25A9.5 9.5 0 0 1 12 2.5Z" fill="#EA4335" />
          <path d="M20.23 7.25A9.5 9.5 0 0 1 12 21.5l4.11-7.12A4.75 4.75 0 0 0 12 7.25h8.23Z" fill="#FBBC05" />
          <circle cx="12" cy="12" r="4.6" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="3.5" fill="#4285F4" />
        </svg>
      )

    // ── Tech Stack ────────────────────────────────────────────────────────
    case 'React':
      return <SiReact className={className} color="#149ECA" aria-hidden="true" />

    case 'TypeScript':
      return <SiTypescript className={className} color="#3178C6" aria-hidden="true" />

    case 'Tailwind':
      return <SiTailwindcss className={className} color="#06B6D4" aria-hidden="true" />

    case 'Vite':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="vite-shield" x1="4" y1="4" x2="18" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id="vite-bolt" x1="12" y1="3" x2="12" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFEA83" />
              <stop offset="50%" stopColor="#FFDD35" />
              <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path
            d="M20.8 5.2 12.45 20.4a.5.5 0 0 1-.9 0L3.2 5.2a.5.5 0 0 1 .55-.72L12 5.95l8.25-1.47a.5.5 0 0 1 .55.72Z"
            fill="url(#vite-shield)"
          />
          <path
            d="M15.8 3.2 9.9 4.4a.3.3 0 0 0-.24.28l-.4 6.1a.3.3 0 0 0 .38.31l1.7-.4c.16-.04.31.1.27.26l-.5 2.4c-.04.17.11.31.28.26l1.05-.32c.17-.05.32.1.28.27l-.8 3.85c-.05.24.27.37.41.17l.1-.14 5.1-10.1a.3.3 0 0 0-.33-.43l-1.75.34a.3.3 0 0 1-.34-.37l1.15-3.95a.3.3 0 0 0-.46-.33Z"
            fill="url(#vite-bolt)"
          />
        </svg>
      )

    case 'Python':
      return (
        <svg {...props}>
          <path
            d="M11.9 2.5c-4.7 0-4.4 2-4.4 2v2.1h4.5v.6H5.8S2.5 6.8 2.5 11.8c0 5 2.9 4.8 2.9 4.8h1.7v-2.3s-.1-2.9 2.9-2.9h4.9s2.7 0 2.7-2.6V5.1s.4-2.6-5.7-2.6Zm-2.5 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5c4.7 0 4.4-2 4.4-2v-2.1H12v-.6h6.2s3.3.4 3.3-4.6c0-5-2.9-4.8-2.9-4.8h-1.7v2.3s.1 2.9-2.9 2.9H9.1s-2.7 0-2.7 2.6v3.7s-.4 2.6 5.7 2.6Zm2.5-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
            fill="#FFD43B"
          />
        </svg>
      )

    case 'HTML5':
      return <SiHtml5 className={className} color="#E34F26" aria-hidden="true" />

    case 'CSS3':
      return (
        <svg {...props}>
          <path d="M4 3.2h16l-1.45 15.8L12 21l-6.55-2L4 3.2Z" fill="#1572B6" />
          <path d="M12 4.6h6.6L17.4 17.8 12 19.4V4.6Z" fill="#33A9DC" />
          <path
            d="M7.6 7.4h8.9l-.3 2.3H12l-.15 1.2h4.1l-.45 4.9-3.5 1.1-3.5-1.1-.25-2.6h2l.15 1.3 1.6.5 1.6-.5.2-1.8H8.1l-.2-1.9h4.1l.2-1.2H7.4l.2-2.2Z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'Git & GitHub':
      return <SiGithub className={className} color="#181717" aria-hidden="true" />

    default:
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#8a2232" strokeWidth="2" />
          <circle cx="12" cy="12" r="3" fill="#8a2232" />
        </svg>
      )
  }
}
