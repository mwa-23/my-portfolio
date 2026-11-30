import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'

  return (
    <Reveal className={alignment}>
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-teal-400">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-mist-400">{description}</p>}
    </Reveal>
  )
}
