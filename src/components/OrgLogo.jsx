import { base } from '../data/portfolio'

// Brand marks for certificate issuers. Sources and licence notes are in README.md.
const brands = {
  IBM: { file: 'ibm.svg', label: 'IBM' },
  Google: { file: 'google.svg', label: 'Google' },
  DataCamp: { file: 'datacamp.svg', label: 'DataCamp' },
  Coursera: { file: 'coursera.svg', label: 'Coursera' },
  WorldQuant: {
    file: 'worldquant.svg',
    label: 'WorldQuant University',
    wide: true,
  },
  'WorldQuant University': {
    file: 'worldquant.svg',
    label: 'WorldQuant University',
    wide: true,
  },
}

// Organisations whose logos are protected or not available as open assets get
// a simple typographic mark, so the site does not imply permission to use them.
const monograms = {
  MSI: 'border-teal-400/30 bg-teal-400/15 text-teal-300',
  DKT: 'border-sky-400/30 bg-sky-400/15 text-sky-300',
  MSF: 'border-red-400/30 bg-red-400/15 text-red-300',
  UM2: 'border-violet-400/30 bg-violet-400/15 text-violet-300',
  YU: 'border-amber-400/30 bg-amber-400/15 text-amber-300',
}

const chipSizes = {
  sm: 'h-8 w-8 p-1.5 rounded-lg',
  md: 'h-10 w-10 p-2 rounded-xl',
  wide: 'h-8 w-24 px-2 py-1 rounded-lg',
}

const monoSizes = {
  sm: 'h-8 w-8 text-[9px] rounded-lg',
  md: 'h-10 w-10 text-[10px] rounded-xl',
  wide: 'h-8 w-24 text-[9px] rounded-lg',
}

export default function OrgLogo({ name, size = 'md', className = '' }) {
  const brand = brands[name]

  if (brand) {
    const resolvedSize = brand.wide && size === 'md' ? 'wide' : size
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center border border-black/10 bg-[#fff] ${chipSizes[resolvedSize]} ${className}`}
      >
        <img
          src={`${base}logos/${brand.file}`}
          alt={brand.label}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </span>
    )
  }

  return (
    <span
      role="img"
      aria-label={name}
      className={`grid shrink-0 place-items-center border font-mono font-bold ${monoSizes[size]} ${
        monograms[name] || 'border-white/10 bg-white/5 text-mist-300'
      } ${className}`}
    >
      {name}
    </span>
  )
}
