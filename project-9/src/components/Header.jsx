import { useDispatch, useSelector } from 'react-redux'
import { useClock } from '../hooks/useClock.js'
import { selectBoardStats } from '../store/Selectors.js'
import { resetBoard } from '../store/boardSlice.js'

export default function Header() {
  const now = useClock()
  const dispatch = useDispatch()
  const { total, done, high, percent } = useSelector(selectBoardStats)

  return (
    <header className="border-b border-ink-600 bg-ink-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500 text-lg font-bold text-ink-950 shadow-lg shadow-brand-500/30">K</div>
          <div>
            <h1 className="text-lg font-semibold leading-tight text-white">KanbanHub</h1>
            <p className="text-xs text-slate-400">Team &amp; resource manager</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <Stat label="Tasks" value={total} />
          <Stat label="High priority" value={high} tone="text-brand-400" />
          <div className="w-40">
            <div className="mb-1 flex justify-between text-xs text-slate-400">
              <span>Done</span><span className="text-mint-400">{done}/{total} · {percent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-ink-700">
              <div className="h-full rounded-full bg-mint-500 transition-all" style={{ width: `${percent}%` }} />
            </div>
          </div>
          <div className="rounded-lg border border-ink-600 bg-ink-800 px-3 py-1.5 text-right">
            <div className="font-mono text-base text-white">{now.toLocaleTimeString()}</div>
            <div className="text-xs text-slate-400">{now.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</div>
          </div>
          <button
            onClick={() => window.confirm('Reset the board to the starting data?') && dispatch(resetBoard())}
            className="rounded-lg border border-ink-600 px-3 py-2 text-xs text-slate-300 hover:border-brand-500 hover:text-brand-400"
          >
            Reset board
          </button>
        </div>
      </div>
    </header>
  )
}

function Stat({ label, value, tone = 'text-white' }) {
  return (
    <div className="rounded-lg border border-ink-600 bg-ink-800 px-3 py-1.5">
      <div className={`text-lg font-semibold leading-tight ${tone}`}>{value}</div>
      <div className="text-xs text-slate-400">{label}</div>
    </div>
  )
}
