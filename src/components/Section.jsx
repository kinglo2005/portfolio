import { useReveal } from '../hooks.js'

// The shared layout for every section, so they all look consistent.
export default function Section({ id, label, title, children }) {
  const ref = useReveal()

  return (
    <section id={id} className="border-b border-line py-16">
      <div ref={ref} className="reveal mx-auto max-w-5xl px-5">
        <p className="mb-3 font-mono text-xs font-medium text-accent">{label}</p>
        <h2 className="mb-6 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  )
}
