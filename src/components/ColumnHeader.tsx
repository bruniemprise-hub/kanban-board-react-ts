import React from 'react'
import type { KanbanColumn } from '../store/useKanbanStore'

interface ColumnHeaderProps {
  column:    KanbanColumn
  count:     number
  onAddCard: (columnId: string) => void
}

const ColumnHeader: React.FC<ColumnHeaderProps> = ({
  column, count, onAddCard,
}) => {
  const isOverLimit = column.limit !== null && count > column.limit

  return (
    <div className={`flex items-center justify-between mb-3 pb-3
                     border-b-2 ${column.color}`}>
      <div className="flex items-center gap-2">
        <span className="text-lg">{column.icon}</span>
        <h2 className="font-bold text-white text-sm">{column.title}</h2>
        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
          isOverLimit
            ? 'bg-red-500/20 text-red-400'
            : 'bg-gray-800 text-gray-400'
        }`}>
          {count}{column.limit ? `/${column.limit}` : ''}
        </span>
      </div>
      <button
        onClick={() => onAddCard(column.id)}
        className="text-gray-500 hover:text-white hover:bg-gray-800
                   w-7 h-7 rounded-lg flex items-center justify-center
                   transition-all duration-200 text-lg font-bold"
        title={`Adicionar card em ${column.title}`}
      >
        +
      </button>
    </div>
  )
}

export default ColumnHeader