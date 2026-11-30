import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import { Close, Download, Menu } from './icons'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'wqu-projects', label: 'WQU Lab' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-white/10 bg-ink-950/90 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <a href="#top" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <img
            src={profile.photo}
            alt={profile.name}
            width="40"
            height="40"
            className="h-10 w-10 rounded-xl border border-teal-400/40 object-cover transition-transform group-hover:-rotate-3"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-bold text-white">{profile.name}</span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-mist-500">
              {profile.role}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative py-2 text-sm font-medium transition-colors ${
                activeSection === id ? 'text-teal-300' : 'text-mist-300 hover:text-white'
              }`}
            >
              {label}
              {activeSection === id && (
                <span className="absolute inset-x-0 -bottom-0.5 h-px bg-teal-400" aria-hidden="true" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={profile.cvFile}
            download
            className="hidden items-center gap-2 rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-2.5 text-sm font-semibold text-teal-300 transition-colors hover:bg-teal-400 hover:text-ink-950 sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-mist-100 transition-colors hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-ink-950/95 px-5 pb-6 pt-3 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-white/5 py-3 text-sm font-medium ${
                  activeSection === id ? 'text-teal-300' : 'text-mist-200'
                }`}
              >
                {label}
              </a>
            ))}
            <a
              href={profile.cvFile}
              download
              className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-teal-400 px-4 py-2.5 text-sm font-semibold text-ink-950"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
