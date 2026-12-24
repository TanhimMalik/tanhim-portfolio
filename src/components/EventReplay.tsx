import { useState } from 'react'
import { eyebrow } from './ui'

const stages = ['Saved', 'Applied', 'Interview']

// In the order they arrived. The last one happened before the interview invite.
const events = [
  { title: 'Saved from the extension', date: 'Oct 1', stage: 0 },
  { title: 'Application submitted', date: 'Oct 2', stage: 1 },
  { title: 'Interview invite', date: 'Oct 9', stage: 2 },
  { title: 'Confirmation email, arrives late', date: 'Oct 2', stage: 1 },
]

export function EventReplay() {
  const [undone, setUndone] = useState<number[]>([])
  const active = events.filter((_, i) => !undone.includes(i))
  // Callback replays events by date and only moves forward, which here is the furthest stage reached.
  const current = Math.max(...active.map((event) => event.stage))

  const toggle = (i: number) => setUndone(undone.includes(i) ? undone.filter((n) => n !== i) : [...undone, i])

  return (
    <div>
      <div aria-live="polite">
        <p className="text-sm text-muted">Status</p>
        <p className="mt-1 font-display text-3xl font-bold tracking-tight text-accent-ink">{stages[current]}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {undone.length === 0
            ? "The confirmation came last but is dated Oct 2, so it can't move the status back."
            : `Worked out again from the ${active.length === 1 ? 'one event' : `${active.length} events`} left.`}
        </p>
      </div>

      <ol className="mt-5 border-t border-line">
        {events.map((event, i) => {
          const isUndone = undone.includes(i)
          return (
            <li key={event.title} className="flex items-center gap-4 border-b border-line py-2">
              <span
                aria-hidden
                className={`size-2 shrink-0 rounded-full ${isUndone ? 'border border-faint' : 'bg-accent'}`}
              />
              <div className="min-w-0 flex-1">
                <p className={`text-sm font-semibold ${isUndone ? 'text-muted line-through' : ''}`}>{event.title}</p>
                <p className={`${eyebrow} mt-0.5 text-muted`}>{event.date}</p>
              </div>
              <button
                type="button"
                onClick={() => toggle(i)}
                disabled={!isUndone && active.length === 1}
                aria-label={`${isUndone ? 'Restore' : 'Undo'}: ${event.title}`}
                className="min-h-11 min-w-16 cursor-pointer rounded-lg px-2 text-right text-sm font-semibold text-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUndone ? 'Restore' : 'Undo'}
              </button>
            </li>
          )
        })}
      </ol>
      <p className={`${eyebrow} mt-4 text-muted`}>Example events. Undo one to see the status change.</p>
    </div>
  )
}
