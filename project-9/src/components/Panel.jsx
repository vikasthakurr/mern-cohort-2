export default function Panel({ title, action, children }) {
  return (
    <section className="rounded-xl border border-ink-600 bg-ink-800/80 p-4 shadow-lg shadow-black/30">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}
