import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-bold text-mist-200">{profile.name}</span> · {profile.role}
        </p>
        <p className="font-mono">Built with React, Vite & Tailwind CSS</p>
        <a href="#top" className="font-semibold text-teal-400 hover:underline">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
