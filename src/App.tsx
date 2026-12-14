import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { IntroSplash } from './components/IntroSplash'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { OjtJourneyPage } from './pages/OjtJourneyPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ContactPage } from './pages/ContactPage'
import { CvPage } from './pages/CvPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return null
}

function PortfolioShell() {
  const location = useLocation()
  // Show the line-by-line typing intro first whenever the portfolio link is entered
  const [showIntro, setShowIntro] = useState(true)

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
  }, [])

  // Dismiss intro immediately if user clicks any navigation link while intro is running
  useEffect(() => {
    if (location.pathname !== '/') {
      setShowIntro(false)
    }
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-sea-salt text-ink">
      <ScrollToTop />
      <Navbar />

      <AnimatePresence mode="wait">
        {showIntro && <IntroSplash onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/ojt" element={<OjtJourneyPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cv" element={<CvPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <PortfolioShell />
      </BrowserRouter>
    </MotionConfig>
  )
}
