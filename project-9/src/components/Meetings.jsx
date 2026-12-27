import { useClock } from '../hooks/useClock.js'
import { meetings } from '../data/seed.js'
import Panel from './Panel.jsx'

const toMinutes = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }

export default function Meetings() {
  const now = useClock()
  const current = now.getHours() * 60 + now.getMinutes()
  const nextId = meetings.find((m) => toMinutes(m.time) >= current)?.id

  return (
    <Panel title="Today's meetings">
      <ul className="space-y-3">
        {[...meetings].sort((a, b) => toMinutes(a.time) - toMinutes(b.time)).map((m) => {
          const past = toMinutes(m.time) < current
          const next = m.id === nextId
          return (
            <li key={m.id} className={`rounded-lg border p-3 ${next ? 'border-mint-500/60 bg-mint-500/5' : 'border-ink-600 bg-ink-900/60'} ${past ? 'opacity-50' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-brand-400">{m.time}</span>
                {next && <span className="rounded-full bg-mint-500/20 px-2 text-[11px] text-mint-400">Up next</span>}
              </div>
              <p className="mt-1.5 text-sm text-slate-100">{m.title}</p>
              <p className="mt-1 text-xs text-slate-400">{m.attendees.join(', ')}</p>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
