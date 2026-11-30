import { useEffect, useState } from 'react'
import {
  certificateProviders,
  certificateUrl,
  certificates,
  issuerLogos,
} from '../data/portfolio'
import OrgLogo from './OrgLogo'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { Close, ExternalLink } from './icons'

export default function Certificates() {
  const [provider, setProvider] = useState('All')
  const [active, setActive] = useState(null)

  const visible = certificates.filter(
    (certificate) => provider === 'All' || certificate.provider === provider,
  )

  useEffect(() => {
    if (!active) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActive(null)
    }
    const previousOverflow = document.body.style.overflow

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [active])

  return (
    <section id="certificates" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="05 / Certificates"
          title="Continuous learning, documented."
          description="Nine certificates in analytics, Python, AI and visualisation. Select any card to read the original PDF."
        />

        <Reveal className="mt-9">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certificates by provider">
            {certificateProviders.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setProvider(item)}
                aria-pressed={provider === item}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  provider === item
                    ? 'border-teal-400 bg-teal-400 text-ink-950'
                    : 'border-white/15 text-mist-300 hover:border-teal-400/50 hover:text-white'
                }`}
              >
                {item !== 'All' && (
                  <OrgLogo name={item} size={item === 'WorldQuant' ? 'wide' : 'sm'} />
                )}
                {item}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((certificate, index) => (
            <Reveal key={certificate.id} delay={Math.min(index * 50, 200)}>
              <button
                type="button"
                onClick={() => setActive(certificate)}
                className="group flex h-full w-full flex-col rounded-2xl border border-white/10 bg-ink-900/60 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:bg-ink-850"
                aria-label={`View ${certificate.title} certificate`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {issuerLogos(certificate.issuer).map((name) => (
                      <OrgLogo key={name} name={name} />
                    ))}
                  </div>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-mist-500">
                    {certificate.provider}
                  </span>
                </div>

                <h3 className="mt-5 text-sm font-bold leading-snug text-white transition-colors group-hover:text-teal-300">
                  {certificate.title}
                </h3>
                <p className="mt-1.5 text-xs text-mist-400">{certificate.issuer}</p>
                <p className="mt-4 text-xs text-mist-500">{certificate.focus}</p>

                <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-mist-500">
                  <span>{certificate.date}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-teal-400">
                    View PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setActive(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} certificate`}
            className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink-900 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-2 sm:flex">
                  {issuerLogos(active.issuer).map((name) => (
                    <OrgLogo
                      key={name}
                      name={name}
                      size={name === 'WorldQuant University' ? 'wide' : 'sm'}
                    />
                  ))}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white sm:text-base">{active.title}</h2>
                  <p className="mt-1 text-xs text-mist-500">
                    {active.issuer} · {active.date}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 text-mist-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close certificate viewer"
              >
                <Close />
              </button>
            </div>

            <iframe
              title={`${active.title} certificate PDF`}
              src={certificateUrl(active.file)}
              className="min-h-0 flex-1 bg-[#fff]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3 text-xs">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-mist-500">
                {active.credential && <span>{active.credential}</span>}
                {active.hours && <span>{active.hours}</span>}
                {active.verifyUrl && (
                  <a
                    href={active.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-teal-300 hover:underline"
                  >
                    Verify credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              <a
                href={certificateUrl(active.file)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-teal-300 hover:underline"
              >
                Open in new tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
