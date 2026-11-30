import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import { ArrowDown, ArrowUpRight, Document, Mail } from './icons'

const bars = [42, 58, 36, 72, 54, 84, 63, 92]

function Sparkline({ points }) {
  return (
    <svg viewBox="0 0 80 28" className="h-7 w-20" aria-hidden="true">
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-32 h-[620px] w-[620px] rounded-full bg-teal-500/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-teal-300">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden="true" />
              {profile.role} · {profile.secondaryRole}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-[2.75rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">
              Hi, I’m {profile.name}.
              <span className="mt-2 block bg-gradient-to-r from-teal-300 via-teal-400 to-gold-400 bg-clip-text text-transparent">
                I turn data into decisions.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist-300">{profile.tagline}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-400">
              {profile.summary[0]}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3 text-sm font-bold text-ink-950 transition-transform hover:-translate-y-0.5 hover:bg-teal-300"
              >
                Explore selected work
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-mist-100 transition-colors hover:border-teal-400/60 hover:bg-white/5"
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-mist-300 transition-colors hover:text-teal-300"
              >
                <Document className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-2xl font-extrabold text-white sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-mist-500">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-teal-400/25 bg-ink-900/70 p-3 pr-5 backdrop-blur-xl">
            <img
              src={profile.photo}
              alt={profile.name}
              width="56"
              height="56"
              className="h-14 w-14 shrink-0 rounded-xl border border-teal-400/30 object-cover"
            />
            <div>
              <p className="text-sm font-bold text-white">{profile.name}</p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-teal-400">
                {profile.role} · {profile.location}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-ink-900/80 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal-400/70" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist-500">
                Dashboard concept
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { label: 'Coverage', points: '0,24 14,19 28,21 42,12 56,15 68,7 80,4', color: 'text-teal-300' },
                { label: 'Data quality', points: '0,22 14,20 28,14 42,16 56,9 68,11 80,5', color: 'text-sky-300' },
                { label: 'Timeliness', points: '0,25 14,17 28,19 42,13 56,14 68,8 80,6', color: 'text-gold-400' },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/5 bg-ink-850 p-3 sm:p-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wide text-mist-500">
                    {metric.label}
                  </p>
                  <div className={`mt-2 ${metric.color}`}>
                    <Sparkline points={metric.points} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-white/5 bg-ink-850 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-mist-200">Field reporting overview</p>
                <span className="font-mono text-[10px] text-mist-500">W1 – W8</span>
              </div>
              <div className="mt-6 flex h-32 items-end gap-2 sm:gap-3" aria-hidden="true">
                {bars.map((height, index) => (
                  <div key={index} className="flex h-full flex-1 items-end">
                    <div
                      className={`w-full rounded-t-md ${
                        index === bars.length - 1
                          ? 'bg-gradient-to-t from-teal-500 to-teal-300'
                          : 'bg-teal-400/25'
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Power BI', 'Python', 'Excel', 'Kobo'].map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-mist-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 hidden max-w-[240px] items-center gap-3 rounded-2xl border border-teal-400/25 bg-ink-900/95 p-4 shadow-xl sm:flex">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal-400/15 text-teal-300">
              <ArrowUpRight className="h-5 w-5" />
            </span>
            <p className="text-xs font-semibold leading-snug text-mist-200">
              Field data
              <span className="block font-normal text-mist-500">→ actionable insight</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
