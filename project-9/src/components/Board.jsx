import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { moveCard } from '../store/boardSlice.js'
import { selectVisibleColumns } from '../store/Selectors.js'
import Column from './Column.jsx'

export default function Board() {
  const dispatch = useDispatch()
  const columns = useSelector(selectVisibleColumns)
  const [overId, setOverId] = useState(null)

  const handleDrop = (e, columnId) => {
    e.preventDefault()
    const cardId = e.dataTransfer.getData('text/plain')
    if (cardId) dispatch(moveCard({ cardId, toColumnId: columnId }))
    setOverId(null)
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          isOver={overId === column.id}
          onDragOver={(e) => { e.preventDefault(); setOverId(column.id) }}
          onDragLeave={() => setOverId(null)}
          onDrop={(e) => handleDrop(e, column.id)}
        />
      ))}
    </div>
  )
}
