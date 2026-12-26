import { useState } from 'react'

export default function Header({ sections, active, progress, dark, onTheme, onSearch }) {
  const [open, setOpen] = useState(false)

  const links = sections.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? 'true' : undefined}
      className={`font-mono text-sm transition-colors hover:text-ink ${active === id ? 'text-accent' : 'text-muted'}`}
    >
      {id}
    </a>
  ))

  const button = 'rounded-md border border-line px-3 py-1.5 font-mono text-xs text-muted hover:text-ink'

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="h-0.5 origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between gap-4 px-5">
        <a href="#top" className="font-mono text-sm font-medium">
          saswat<span className="text-accent">@</span>portfolio
        </a>
        <nav aria-label="Sections" className="hidden gap-5 md:flex">
          {links}
        </nav>
        <div className="flex gap-2">
          <button className={button} onClick={onSearch} aria-label="Open quick menu (Ctrl+K)">
            <span className="hidden sm:inline">Ctrl K</span>
            <span className="sm:hidden">search</span>
          </button>
          <button className={button} onClick={onTheme}>
            {dark ? 'light' : 'dark'}
          </button>
          <button className={`${button} md:hidden`} onClick={() => setOpen(!open)} aria-expanded={open}>
            menu
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Sections" className="flex flex-col gap-3 border-t border-line px-5 py-4 md:hidden">
          {links}
        </nav>
      )}
    </header>
  )
}
