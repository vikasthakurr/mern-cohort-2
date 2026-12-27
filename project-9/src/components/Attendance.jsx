import { useDispatch, useSelector } from 'react-redux'
import { cycleStatus } from '../store/attendenceSlice.js'
import { team } from '../data/seed.js'
import Panel from './Panel.jsx'

const style = {
  present: 'bg-mint-500/15 text-mint-400 ring-mint-500/40',
  remote: 'bg-brand-500/20 text-brand-400 ring-brand-500/40',
  absent: 'bg-slate-500/20 text-slate-400 ring-slate-500/40',
}

export default function Attendance() {
  const dispatch = useDispatch()
  const byId = useSelector((s) => s.attendence.byId)

  return (
    <Panel title="Attendance">
      <ul className="space-y-3">
        {team.map((name) => {
          const status = byId[name]
          return (
            <li key={name} className="flex items-center justify-between rounded-lg bg-ink-900/60 px-3 py-2">
              <span className="text-sm text-slate-200">{name}</span>
              <button
                onClick={() => dispatch(cycleStatus({ memberId: name }))}
                title="Click to change status"
                className={`rounded-full px-3 py-0.5 text-xs capitalize ring-1 ${status ? style[status] : 'text-slate-500 ring-ink-600'}`}
              >
                {status ?? 'not set'}
              </button>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
