import { certificates, certificateUrl, wquProjects, wquSourceUrl } from '../data/portfolio'
import OrgLogo from './OrgLogo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Document, ExternalLink } from './icons'

const award = certificates.find((certificate) => certificate.id === 'wq-ads-lab')
const units = [
  { id: 1, label: 'Unit 1 · Foundations' },
  { id: 2, label: 'Unit 2 · Applied machine learning' },
]

export default function WquProjects() {
  return (
    <section id="wqu-projects" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="06 / WorldQuant Lab"
          title="Eight end-to-end data science projects."
          description="All eight projects of the WorldQuant University Applied Data Science Lab, completed as part of the credential awarded in 2026."
        />

        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <OrgLogo name="WorldQuant" size="wide" className="mr-1" />
            <a
              href={certificateUrl(award.file)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-5 py-2.5 text-xs font-bold text-ink-950 transition-transform hover:-translate-y-0.5 hover:bg-teal-300"
            >
              <Document className="h-4 w-4" />
              View certificate
            </a>
            <a
              href={wquSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-mist-200 transition-colors hover:border-teal-400/60 hover:text-teal-300"
            >
              Curriculum at WorldQuant University
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        {units.map((unit) => (
          <div key={unit.id} className="mt-12">
            <Reveal>
              <div className="flex items-center gap-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">
                  {unit.label}
                </h3>
                <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
              </div>
            </Reveal>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {wquProjects
                .filter((project) => project.unit === unit.id)
                .map((project, index) => (
                  <Reveal key={project.number} delay={index * 70}>
                    <article className="h-full rounded-2xl border border-white/10 bg-ink-900/60 p-6 transition-colors hover:border-teal-400/40">
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-mono text-xs tracking-[0.2em] text-teal-400">
                          Project {project.number}
                        </span>
                        <span className="rounded-full border border-teal-400/25 bg-teal-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-teal-300">
                          Completed
                        </span>
                      </div>

                      <h4 className="mt-4 text-base font-bold leading-snug text-white">
                        {project.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-mist-400">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-mist-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                ))}
            </div>
          </div>
        ))}

        <Reveal>
          <p className="mt-10 text-xs leading-relaxed text-mist-500">
            Project titles and scope follow the{' '}
            <a
              href={wquSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:underline"
            >
              published WorldQuant University curriculum
            </a>
            . Descriptions summarise the work covered in each project; no repository links or personal results are claimed.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
