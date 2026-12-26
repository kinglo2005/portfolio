import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import Network from './Network.jsx'

// Types out each role, deletes it, then moves to the next.
function Typing({ words }) {
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [word, setWord] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (still) return
    const full = words[word].length
    let delay = deleting ? 35 : 70
    if (!deleting && length === full) delay = 1600

    const timer = setTimeout(() => {
      if (!deleting && length === full) setDeleting(true)
      else if (deleting && length === 0) {
        setDeleting(false)
        setWord((word + 1) % words.length)
      } else setLength(length + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(timer)
  }, [word, length, deleting, words, still])

  if (still) return <span className="text-accent">{words.join(', ')}</span>

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="text-accent">
        {words[word].slice(0, length)}
        <span className="animate-pulse">|</span>
      </span>
    </>
  )
}

export default function Hero() {
  return (
    <section id="top" className="border-b border-line py-14 md:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="mb-4 font-mono text-xs font-medium text-signal">{profile.kicker}</p>
          <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-5 min-h-16 text-xl font-medium sm:min-h-8">
            I build <Typing words={profile.roles} />
          </p>
          <p className="mt-3 mb-7 max-w-xl text-lg text-muted">{profile.lead}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-accent px-5 py-3 font-medium text-on-accent transition hover:-translate-y-0.5">
              See my projects
            </a>
            <a href="#contact" className="rounded-md border border-ink px-5 py-3 font-medium transition hover:-translate-y-0.5">
              Contact me
            </a>
          </div>
        </div>
        <Network />
      </div>
    </section>
  )
}
