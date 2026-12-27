import { useDispatch } from 'react-redux'
import { deleteCard } from '../store/boardSlice.js'

const priorityStyle = {
  high: 'bg-brand-500/20 text-brand-400 ring-brand-500/40',
  medium: 'bg-slate-500/20 text-slate-300 ring-slate-500/40',
  low: 'bg-mint-500/15 text-mint-400 ring-mint-500/30',
}

export default function Card({ card }) {
  const dispatch = useDispatch()
  return (
    <article
      draggable
      onDragStart={(e) => { e.dataTransfer.setData('text/plain', card.id); e.dataTransfer.effectAllowed = 'move' }}
      className="group cursor-grab rounded-lg border border-ink-600 bg-ink-800 p-3 shadow-md shadow-black/30 transition hover:border-brand-500/60 active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-sm font-medium text-slate-100">{card.title}</h4>
        <button onClick={() => dispatch(deleteCard(card.id))} aria-label={`Delete ${card.title}`} className="text-slate-500 opacity-0 transition hover:text-red-400 group-hover:opacity-100 focus:opacity-100">×</button>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs text-slate-400">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-600 text-[11px] font-semibold text-white">{card.assignee[0]}</span>
          {card.assignee}
        </span>
        <span className={`rounded-full px-2 py-0.5 text-[11px] capitalize ring-1 ${priorityStyle[card.priority]}`}>{card.priority}</span>
      </div>
    </article>
  )
}
