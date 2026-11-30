import { experience } from '../data/portfolio'
import OrgLogo from './OrgLogo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 / Experience"
          title="A decade across data, programmes and health."
          description="Roles and responsibilities as listed in the CV, from frontline medical work to data analysis and programme leadership."
        />

        <div className="mt-12 space-y-4">
          {experience.map((job, index) => (
            <Reveal key={`${job.period}-${job.role}`} delay={Math.min(index * 60, 240)}>
              <article className="grid gap-4 rounded-3xl border border-white/10 bg-ink-900/60 p-6 transition-colors hover:border-teal-400/25 sm:p-8 lg:grid-cols-[190px_1fr] lg:gap-8">
                <div>
                  <OrgLogo name={job.logo} />
                  <span className="mt-3 block font-mono text-xs uppercase tracking-wide text-teal-400">
                    {job.period}
                  </span>
                  {job.current && (
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold leading-snug text-white">{job.role}</h3>
                  <p className="mt-1 text-sm font-semibold text-teal-300/90">{job.organisation}</p>
                  <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {job.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="relative pl-5 text-sm leading-relaxed text-mist-400 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-teal-400/60"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
