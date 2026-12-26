import { useState } from 'react'
import { filters, projects } from '../data.js'

function ProjectCard({ project }) {
  const [view, setView] = useState('plain')

  return (
    <article className={`rounded-lg border bg-surface p-5 transition hover:-translate-y-1 hover:shadow-xl sm:p-7 ${project.featured ? 'border-accent ring-1 ring-accent' : 'border-line'}`}>
      {project.featured && <p className="mb-2 font-mono text-xs font-medium text-signal">Featured project</p>}
      <h3 className="font-display text-2xl leading-tight">{project.title}</h3>
      {project.subtitle && <p className="mt-1 font-mono text-xs text-muted">{project.subtitle}</p>}

      <div className="mt-5 inline-flex rounded-md border border-line p-1" role="group" aria-label="Explanation style">
        {[
          ['plain', 'In plain terms'],
          ['technical', 'Under the hood'],
        ].map(([key, text]) => (
          <button
            key={key}
            onClick={() => setView(key)}
            aria-pressed={view === key}
            className={`rounded px-3 py-1 font-mono text-xs ${view === key ? 'bg-ink text-bg' : 'text-muted'}`}
          >
            {text}
          </button>
        ))}
      </div>

      {view === 'plain' ? (
        <p className="mt-4 max-w-3xl">{project.plain}</p>
      ) : (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted">
          {project.technical.map(([name, detail]) => (
            <li key={name}>
              <b className="font-semibold text-ink">{name}:</b> {detail}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{tag}</li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-on-accent">
            Live demo
          </a>
        )}
        <a href={project.link} target="_blank" rel="noreferrer" className="font-mono text-sm text-accent underline">
          View on GitHub
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter))

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-3 py-1.5 font-mono text-xs ${filter === f ? 'border-ink bg-ink text-bg' : 'border-line text-muted'}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-5">
        {visible.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </>
  )
}
