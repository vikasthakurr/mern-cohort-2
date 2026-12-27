import { useTeam } from '../hooks/useTeam.js'
import Panel from './Panel.jsx'

export default function Directory() {
  const { data, isPending, isError, error, refetch } = useTeam()

  return (
    <Panel title="Team directory">
      {isPending && <p className="text-sm text-slate-400">Loading…</p>}
      {isError && (
        <div className="text-sm text-red-400">
          {error.message}{' '}
          <button onClick={() => refetch()} className="underline">Retry</button>
        </div>
      )}
      <ul className="max-h-72 space-y-3 overflow-y-auto">
        {data?.map((u) => (
          <li key={u.id} className="rounded-lg bg-ink-900/60 px-3 py-2">
            <p className="text-sm text-slate-100">{u.name}</p>
            <p className="truncate text-xs text-slate-400">{u.email}</p>
            <p className="text-xs text-brand-400">{u.company}</p>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
