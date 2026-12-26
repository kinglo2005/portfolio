import { useEffect, useState } from 'react'
import { about, posts, profile, skills, timeline } from './data.js'
import { useCopy, useScroll, useTheme } from './hooks.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Section from './components/Section.jsx'
import Projects from './components/Projects.jsx'
import CommandMenu from './components/CommandMenu.jsx'

const sections = ['about', 'projects', 'experience', ...(posts.length ? ['writing'] : []), 'skills', 'contact']
const label = (id, text = id) => `${String(sections.indexOf(id) + 1).padStart(2, '0')} / ${text}`

export default function App() {
  const [dark, toggleTheme] = useTheme()
  const { progress, active } = useScroll(sections)
  const [menu, setMenu] = useState(false)
  const [copied, copy] = useCopy()

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setMenu((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const commands = [
    ...sections.map((id) => ({ label: `Go to ${id}`, run: () => document.getElementById(id).scrollIntoView() })),
    { label: 'Switch light / dark theme', run: toggleTheme },
    { label: 'Copy email address', run: () => copy(profile.email) },
    { label: 'Open GitHub', run: () => window.open(profile.github, '_blank', 'noopener') },
    { label: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
  ]

  return (
    <>
      <Header sections={sections} active={active} progress={progress} dark={dark} onTheme={toggleTheme} onSearch={() => setMenu(true)} />
      <CommandMenu open={menu} onClose={() => setMenu(false)} commands={commands} />

      <main>
        <Hero />

        <Section id="about" label={label('about')} title={about.title}>
          <div className="grid gap-8 md:grid-cols-[1.1fr_1fr]">
            <div className="space-y-4">
              {about.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <dl className="self-start border-t border-line">
              {about.facts.map(([key, value]) => (
                <div key={key} className="flex justify-between gap-4 border-b border-line py-3 text-sm">
                  <dt className="font-mono text-xs text-muted">{key}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {about.offers.map(([title, text]) => (
              <div key={title} className="border-t-2 border-ink pt-4">
                <h3 className="mb-2 font-display text-lg leading-snug">{title}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" label={label('projects')} title="Projects">
          <Projects />
        </Section>

        <Section id="experience" label={label('experience')} title="Experience and education">
          <ol className="border-l-2 border-line">
            {timeline.map((item) => (
              <li key={item.title} className="relative pb-7 pl-6">
                <span className="absolute top-2 -left-[7px] size-3 rounded-full bg-accent" />
                <p className="font-mono text-xs font-medium text-signal">{item.when}</p>
                <h3 className="my-1 font-display text-xl">{item.title}</h3>
                <p className="text-sm text-muted">{item.org}</p>
                <ul className="mt-2 max-w-2xl list-disc space-y-1 pl-5 text-muted">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        {posts.length > 0 && (
          <Section id="writing" label={label('writing')} title="LinkedIn posts">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article key={post.title} className="flex flex-col gap-2 rounded-lg border border-dashed border-line bg-surface p-6">
                  <p className="font-mono text-xs text-signal">{post.date}</p>
                  <h3 className="font-display text-xl leading-snug">{post.title}</h3>
                  <p className="text-sm text-muted">{post.excerpt}</p>
                  <a href={post.link} target="_blank" rel="noreferrer" className="mt-auto font-mono text-sm text-accent underline">
                    Read on LinkedIn
                  </a>
                </article>
              ))}
            </div>
          </Section>
        )}

        <Section id="skills" label={label('skills')} title="Skills by category">
          <div className="grid gap-7 md:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="border-t-2 border-ink pt-4">
                <h3 className="mb-3 font-mono text-xs text-muted">{group}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <li key={item} className="rounded border border-line bg-surface px-2 py-0.5 text-sm transition hover:border-accent">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" label={label('contact')} title="Let's talk">
          <p className="mb-6 max-w-xl text-muted">
            I'm looking for software engineering and API development roles starting 2027. Email is the fastest way to reach me.
          </p>
          <div className="mb-6 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-md bg-accent px-5 py-3 font-medium text-on-accent">
              Email me
            </a>
            <button onClick={() => copy(profile.email)} className="rounded-md border border-ink px-5 py-3 font-medium">
              <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
            </button>
            {profile.resume && (
              <a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-md border border-ink px-5 py-3 font-medium">
                Resume
              </a>
            )}
          </div>
          <ul className="space-y-2 break-all">
            <li>{profile.email}</li>
            {profile.phone && <li>{profile.phone}</li>}
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-accent underline">LinkedIn</a>
              {' · '}
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-accent underline">GitHub</a>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="mx-auto max-w-5xl px-5 py-6 font-mono text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  )
}
