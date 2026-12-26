import { useState } from 'react'

const switches = [70, 150, 230, 300]
const hosts = [
  [0, 40],
  [0, 100],
  [1, 150],
  [2, 210],
  [3, 270],
  [3, 330],
]

// Click (or press Enter on) a switch to "break" its link, like a real network fault.
export default function Network() {
  const [down, setDown] = useState([])
  const toggle = (i) => setDown((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
  const color = (i) => (down.includes(i) ? 'stroke-signal [stroke-dasharray:5]' : 'stroke-line')

  return (
    <figure className="mx-auto w-full max-w-sm">
      <svg viewBox="0 0 360 290" className="w-full" aria-label="Interactive network: a controller, four switches and six devices">
        {switches.map((x, i) => (
          <line key={x} x1="180" y1="50" x2={x} y2="150" strokeWidth="1.5" className={color(i)} />
        ))}
        {hosts.map(([s, x]) => (
          <line key={x} x1={switches[s]} y1="150" x2={x} y2="245" strokeWidth="1.5" className={color(s)} />
        ))}
        {hosts.map(([s, x]) => (
          <g key={x}>
            <circle cx={x} cy="245" r="8" strokeWidth="1.5" className="fill-surface stroke-ink" />
            {!down.includes(s) && (
              <circle r="4" className="fill-signal motion-reduce:hidden">
                <animateMotion dur={`${2.5 + (x % 7) * 0.2}s`} repeatCount="indefinite" path={`M180,50 L${switches[s]},150 L${x},245`} />
              </circle>
            )}
          </g>
        ))}
        <circle cx="180" cy="50" r="16" className="fill-accent" />
        <text x="202" y="36" className="fill-muted font-mono text-[11px]">controller</text>
        {switches.map((x, i) => (
          <rect
            key={x}
            x={x - 16}
            y="137"
            width="32"
            height="26"
            rx="4"
            strokeWidth="1.5"
            role="button"
            tabIndex="0"
            aria-label={`Switch ${i + 1}`}
            aria-pressed={down.includes(i)}
            onClick={() => toggle(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggle(i)
              }
            }}
            className={`cursor-pointer ${down.includes(i) ? 'fill-signal stroke-signal' : 'fill-surface stroke-ink hover:stroke-accent'}`}
          />
        ))}
      </svg>
      <figcaption aria-live="polite" className="text-center font-mono text-xs text-muted">
        {down.length ? `${down.length} link(s) down. Click again to restore.` : 'Try it: click a switch to break its link.'}
      </figcaption>
    </figure>
  )
}
