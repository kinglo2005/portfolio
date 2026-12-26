import { useEffect, useRef, useState } from 'react'

// A quick menu like the one in VS Code: press Ctrl+K, type, press Enter.
export default function CommandMenu({ open, onClose, commands }) {
  const dialog = useRef(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      dialog.current.showModal()
    } else {
      dialog.current.close()
    }
  }, [open])

  const run = (command) => {
    if (!command) return
    onClose()
    // wait for the menu to close before scrolling
    setTimeout(command.run, 0)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(results[index])
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto mt-24 w-[min(28rem,calc(100%-2rem))] rounded-lg border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/50"
    >
      <input
        autoFocus
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setIndex(0)
        }}
        onKeyDown={onKeyDown}
        placeholder="Type a command..."
        aria-label="Search commands"
        className="w-full border-b border-line bg-transparent px-4 py-3 outline-none"
      />
      <ul className="max-h-72 overflow-auto p-2">
        {results.map((c, i) => (
          <li key={c.label}>
            <button
              onClick={() => run(c)}
              onMouseEnter={() => setIndex(i)}
              className={`w-full rounded px-3 py-2 text-left text-sm ${i === index ? 'bg-accent text-on-accent' : ''}`}
            >
              {c.label}
            </button>
          </li>
        ))}
        {results.length === 0 && <li className="px-3 py-2 text-sm text-muted">Nothing matches.</li>}
      </ul>
    </dialog>
  )
}
