import { useState } from 'react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { ArrowUpRight, Mail, MapPin, Phone } from './icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-teal-400/25 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal-500/15 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="07 / Contact"
                  title="Let’s talk about your data."
                  description="Open to conversations about data analysis, dashboards, monitoring frameworks and evidence use."
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-ink-950 transition-transform hover:-translate-y-0.5 hover:bg-teal-300"
                  >
                    <Mail className="h-4 w-4" />
                    Send an email
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-mist-100 transition-colors hover:border-teal-400/60 hover:bg-white/5"
                  >
                    {copied ? 'Email copied' : 'Copy email'}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-ink-950/50 p-6">
                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wide text-mist-500">Email</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-1 block break-all text-sm font-semibold text-mist-100 hover:text-teal-300"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wide text-mist-500">Phone</p>
                      <a
                        href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}
                        className="mt-1 block text-sm font-semibold text-mist-100 hover:text-teal-300"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wide text-mist-500">Location</p>
                      <p className="mt-1 text-sm font-semibold text-mist-100">{profile.location}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
