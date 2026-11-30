import { education, profile, skillGroups } from '../data/portfolio'
import OrgLogo from './OrgLogo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function SkillsEducation() {
  return (
    <section id="skills" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 / Capabilities"
          title="Skills and education."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-14">
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-ink-900/60 p-6">
                  <h3 className="text-base font-bold text-white">{group.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-mist-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="rounded-3xl border border-white/10 bg-ink-900/60 p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">Education</p>
              <ol className="mt-6 space-y-6 border-l border-white/10 pl-6">
                {education.map((item) => (
                  <li key={item.qualification} className="relative">
                    <span
                      className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink-900 bg-teal-400"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-mist-500">{item.year}</p>
                    <p className="mt-1 font-bold text-white">{item.qualification}</p>
                    <div className="mt-2 flex items-center gap-2.5">
                      <OrgLogo name={item.logo} size="sm" />
                      <p className="text-sm text-mist-400">{item.institution}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist-500">Languages</p>
                <p className="mt-2 text-sm text-mist-300">
                  {profile.languages.map(({ name }) => name).join(' · ')}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
