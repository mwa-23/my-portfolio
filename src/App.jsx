import { useEffect, useState } from 'react'
import About from './components/About'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import SelectedWork from './components/SelectedWork'
import SkillsEducation from './components/SkillsEducation'
import WquProjects from './components/WquProjects'

const sectionIds = [
  'about',
  'work',
  'experience',
  'skills',
  'certificates',
  'wqu-projects',
  'contact',
]

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const marker = window.innerHeight * 0.35
      let current = ''

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= marker) current = id
      }

      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return activeSection
}

export default function App() {
  const activeSection = useActiveSection()

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_0%,rgba(20,184,166,0.10),transparent_38%),radial-gradient(circle_at_85%_15%,rgba(59,130,246,0.07),transparent_35%)]"
        aria-hidden="true"
      />
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <SelectedWork />
        <Experience />
        <SkillsEducation />
        <Certificates />
        <WquProjects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
