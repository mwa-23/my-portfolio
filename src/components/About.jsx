import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="01 / About"
              title="Evidence, systems and the people who use them."
            />
            <Reveal delay={100}>
              <div className="mt-7 space-y-5 text-base leading-relaxed text-mist-300">
                {profile.summary.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap gap-2">
                {profile.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-teal-400/25 bg-teal-400/5 px-3 py-1.5 text-xs font-semibold text-teal-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:pt-14">
            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">
                Based in
              </p>
              <p className="mt-2 text-xl font-bold text-white">{profile.location}</p>

              <div className="my-7 h-px bg-white/10" />

              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Tools I use</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Power BI', 'Python', 'Excel', 'Cognos', 'Kobo'].map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-mist-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="my-7 h-px bg-white/10" />

              <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Languages</p>
              <ul className="mt-3 space-y-3">
                {profile.languages.map(({ name, level }) => (
                  <li key={name} className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-mist-100">{name}</span>
                    <span className="text-mist-500">{level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
