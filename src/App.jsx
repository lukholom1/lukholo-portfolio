import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Layer from './components/Layer'
import GlitchOverlay from './components/GlitchOverlay'
import Stack from './components/Stack'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import BootSequence from './components/BootSequence'
import Journey from './components/Journey'
const businessProjects = [
  {
    name: 'NextWaveIT — WIL Business Analysis',
    tag: 'Capstone',
    description:
      'End-to-end digitisation of a laundromat operation: process mapping, requirements, a Chromis POS rollout, and a basket-tracking system that replaced manual paper processes.',
    stack: ['Business Analysis', 'Process Design', 'POS', 'Requirements'],
  },
  {
    name: 'CAPACITI YES Programme',
    tag: 'Learnership',
    description:
      'IT Digital Associate delivering AI-assisted software development, technical documentation, and cross-functional collaboration inside a structured learnership.',
    stack: ['Documentation', 'Agile Delivery', 'Stakeholder Comms'],
  },
]

const applicationProjects = [
  {
    name: 'OpsAssist',
    tag: 'Full-Stack AI',
    description:
      'AI-assisted ticket management and routing platform built for CAPACITI, including a security-focused code review, an approvals workflow, and a predictive ticket-surge forecasting module using moving averages and seasonality decomposition.',
    stack: ['React', 'TypeScript', 'Supabase', 'Cloudflare Workers', 'Zod'],
  },
  {
    name: 'Cash Cam POS',
    tag: 'Desktop App',
    description:
      'A point-of-sale system that evolved from a React/Supabase web app into a single self-contained offline HTML file with IndexedDB — barcode scanner support and credit account management included.',
    stack: ['React', 'IndexedDB', 'Electron'],
  },
  {
    name: 'Foam Laundromat Platform',
    tag: 'Client + Dashboard',
    description:
      'Client-facing portal and business dashboard with real-time order tracking, drawing directly on WIL project experience with laundromat operations.',
    stack: ['Supabase Realtime', 'React'],
  },
  {
    name: 'CoreFlow Business Solutions',
    tag: 'Freelance',
    description:
      'Website for a freelance IT services venture serving South African SMEs — websites, POS setup, CCTV, Wi-Fi, and ongoing support.',
    stack: ['React', 'Tailwind'],
  },
]

const hardwareProjects = [
  {
    name: 'Dishwasher Retrofit Control Board',
    tag: 'ESP32-S2',
    description:
      'Embedded control system with relay switching, OLED status display, DS18B20 temperature sensing, pause/resume cycle logic, and a hardware safety cut-off.',
    stack: ['ESP32-S2', 'C++', 'Sensors', 'Relay Control'],
  },
  {
    name: 'PC Builds & Upgrades',
    tag: 'Since High School',
    description:
      'Ongoing hobby spanning custom PC builds, component upgrades, and low-voltage circuit design — the hands-on counterpart to the software work.',
    stack: ['Hardware', 'Circuit Design'],
  },
]

const GLITCH_SWAP_MS = 90
const GLITCH_TOTAL_MS = 240

export default function App() {
  const [page, setPage] = useState('home')
  const [glitching, setGlitching] = useState(false)

  const [booted, setBooted] = useState(() => {
    try {
      return sessionStorage.getItem('lm-booted') === '1'
    } catch {
      return false
    }
  })

  const contentRef = useRef(null)

  const handleBootComplete = () => {
    try {
      sessionStorage.setItem('lm-booted', '1')
    } catch {
      /* ignore */
    }

    setBooted(true)
  }

  const handleNavigate = (target) => {
    if (target === page || glitching) return

    setGlitching(true)

    window.setTimeout(() => {
      setPage(target)

      if (contentRef.current) {
        contentRef.current.scrollTop = 0
      }
    }, GLITCH_SWAP_MS)

    window.setTimeout(() => {
      setGlitching(false)
    }, GLITCH_TOTAL_MS)
  }

  useEffect(() => {
    document.title = `Lukholo Mabuto — ${
      page === 'home'
        ? 'Portfolio'
        : page[0].toUpperCase() + page.slice(1)
    }`
  }, [page])

  const renderPage = () => {
    switch (page) {
      case 'business':
        return (
          <Layer
            id="business"
            index={1}
            title="Business"
            tagline="Where the problem gets understood before anything gets built: process mapping, requirements, stakeholder alignment."
            accent="copper"
            projects={businessProjects}
          />
        )

      case 'application':
        return (
          <Layer
            id="application"
            index={2}
            title="Application"
            tagline="Where the understanding becomes software — full-stack builds, AI-assisted tooling, and the systems that run them in production."
            accent="amber"
            projects={applicationProjects}
          />
        )

      case 'hardware':
        return (
          <Layer
            id="hardware"
            index={3}
            title="Hardware"
            tagline="Where software meets the physical world — embedded control systems, sensors, and circuits."
            accent="copper"
            projects={hardwareProjects}
          />
        )
      case 'journey':
        return <Journey onNavigate={handleNavigate} />
        
      case 'stack':
        return <Stack />

      case 'certifications':
        return <Certifications />

      case 'contact':
        return <Contact />

      default:
        return <Hero onNavigate={handleNavigate} />
    }
  }

  if (!booted) {
    return <BootSequence onComplete={handleBootComplete} />
  }

  return (
    <div className="h-dvh flex flex-col overflow-hidden">

      <GlitchOverlay active={glitching} />

      <Nav
        current={page}
        onNavigate={handleNavigate}
      />

      <main
        ref={contentRef}
        className={`flex-1 min-h-0 overflow-y-auto ${
          glitching ? 'glitching' : ''
        }`}
      >
        {renderPage()}

        <Footer />
      </main>

      <Chatbot />

    </div>
  )
}
