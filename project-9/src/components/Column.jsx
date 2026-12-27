import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addCard } from '../store/boardSlice.js'
import { team } from '../data/seed.js'
import Card from './Card.jsx'

const accent = { todo: 'bg-slate-400', doing: 'bg-brand-500', done: 'bg-mint-400' }
const input = 'w-full rounded-md border border-ink-600 bg-ink-900 px-2 py-1.5 text-sm text-slate-200 outline-none focus:border-brand-500'

export default function Column({ column, isOver, onDragOver, onDragLeave, onDrop }) {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState(team[0])
  const [priority, setPriority] = useState('medium')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    dispatch(addCard({ columnId: column.id, title, assignee, priority }))
    setTitle('')
    setOpen(false)
  }

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`flex min-h-64 flex-col rounded-xl border bg-ink-900/70 p-4 transition-colors ${isOver ? 'border-brand-500 bg-brand-500/5' : 'border-ink-600'}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${accent[column.id] ?? 'bg-slate-400'}`} />
          <h3 className="font-semibold text-white">{column.title}</h3>
          <span className="rounded-full bg-ink-700 px-2 text-xs text-slate-300">{column.cards.length}</span>
        </div>
        <button onClick={() => setOpen((o) => !o)} aria-label={`Add card to ${column.title}`} className="grid h-7 w-7 place-items-center rounded-md text-lg text-brand-400 hover:bg-ink-700">
          {open ? '×' : '+'}
        </button>
      </div>

      {open && (
        <form onSubmit={submit} className="mb-4 space-y-3 rounded-lg border border-ink-600 bg-ink-800 p-3">
          <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" aria-label="Task title" className={input} />
          <div className="flex gap-2">
            <select value={assignee} onChange={(e) => setAssignee(e.target.value)} aria-label="Assignee" className={input}>
              {team.map((n) => <option key={n}>{n}</option>)}
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Priority" className={input}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <button type="submit" className="w-full rounded-md bg-brand-500 py-1.5 text-sm font-semibold text-ink-950 hover:bg-brand-600">Add card</button>
        </form>
      )}

      <div className="flex flex-1 flex-col gap-3">
        {column.cards.map((card) => <Card key={card.id} card={card} />)}
        {column.cards.length === 0 && <p className="py-6 text-center text-sm text-slate-500">No cards</p>}
      </div>
    </div>
  )
}
