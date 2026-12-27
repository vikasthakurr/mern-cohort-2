import { useDispatch, useSelector } from 'react-redux'
import { setSearch, setPriority, setAssignee, clearFilters } from '../store/filterSlice.js'
import { team } from '../data/seed.js'

const field = 'rounded-lg border border-ink-600 bg-ink-800 px-3 py-2 text-sm text-slate-200 outline-none focus:border-brand-500'

export default function Filters() {
  const dispatch = useDispatch()
  const { search, priority, assignee } = useSelector((s) => s.filter)
  const active = search || priority !== 'all' || assignee !== 'all'

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        placeholder="Search tasks…"
        aria-label="Search tasks"
        className={`${field} min-w-48 flex-1`}
      />
      <select value={priority} onChange={(e) => dispatch(setPriority(e.target.value))} aria-label="Priority" className={field}>
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <select value={assignee} onChange={(e) => dispatch(setAssignee(e.target.value))} aria-label="Assignee" className={field}>
        <option value="all">Everyone</option>
        {team.map((n) => <option key={n}>{n}</option>)}
      </select>
      {active && (
        <button onClick={() => dispatch(clearFilters())} className="rounded-lg px-3 py-2 text-sm text-brand-400 hover:text-brand-500">
          Clear
        </button>
      )}
    </div>
  )
}
