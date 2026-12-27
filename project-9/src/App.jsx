import Header from './components/Header.jsx'
import Filters from './components/Filters.jsx'
import Board from './components/Board.jsx'
import Meetings from './components/Meetings.jsx'
import Attendance from './components/Attendance.jsx'
import Directory from './components/Directory.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950 bg-[radial-gradient(ellipse_at_top,rgba(47,128,237,0.12),transparent_60%)]">
      <Header />
      <main className="mx-auto grid max-w-[1500px] items-start gap-6 px-6 py-6 xl:grid-cols-[1fr_340px]">
        <section className="min-w-0 space-y-6">
          <Filters />
          <Board />
        </section>
        <aside className="space-y-6">
          <Meetings />
          <Attendance />
          <Directory />
        </aside>
      </main>
    </div>
  )
}
