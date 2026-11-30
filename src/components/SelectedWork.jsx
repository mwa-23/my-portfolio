import { selectedWork } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { ArrowUpRight } from './icons'

export default function SelectedWork() {
  return (
    <section id="work" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 / Selected work"
          title="From field data to decisions."
          description="Case studies drawn from the responsibilities and achievements listed in the CV — no invented metrics, just the work itself."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {selectedWork.map((work, index) => (
            <Reveal key={work.number} delay={index * 80}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-ink-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-ink-850 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-teal-400">{work.number}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-mist-500">
                    {work.kind}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-white sm:text-2xl">{work.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist-300">{work.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-mist-500">{work.detail}</p>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-mist-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ArrowUpRight className="absolute bottom-6 right-6 h-5 w-5 text-teal-400 opacity-0 transition-opacity group-hover:opacity-100" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
