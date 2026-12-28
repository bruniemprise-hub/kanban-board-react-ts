import React from 'react'
import { useDroppable }              from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { KanbanColumn as KanbanColumnType, KanbanCard } from '../store/useKanbanStore'
import KanbanCardComponent from './KanbanCard'
import ColumnHeader        from './ColumnHeader'

interface KanbanColumnProps {
  column:    KanbanColumnType
  cards:     KanbanCard[]
  onAddCard: (columnId: string) => void
  onEditCard: (card: KanbanCard) => void
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column, cards, onAddCard, onEditCard,
}) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className="flex flex-col min-w-72 w-72 flex-shrink-0">

      <ColumnHeader
        column={column}
        count={cards.length}
        onAddCard={onAddCard}
      />

      {/* Drop Zone */}
      <div
        ref={setNodeRef}
        className={`flex-1 min-h-32 rounded-xl p-2 transition-all duration-200
                    flex flex-col gap-3
                    ${isOver
                      ? 'bg-blue-500/10 border-2 border-dashed border-blue-500/50'
                      : 'bg-gray-900/30 border-2 border-transparent'
                    }`}
      >
        <SortableContext
          items={cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {cards.map((card) => (
            <KanbanCardComponent
              key={card.id}
              card={card}
              onClick={onEditCard}
            />
          ))}
        </SortableContext>

        {/* Empty State */}
        {cards.length === 0 && (
          <div className="flex flex-col items-center justify-center
                          py-8 text-gray-700 text-center">
            <span className="text-3xl mb-2 opacity-50">{column.icon}</span>
            <p className="text-xs">Arraste cards aqui</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default KanbanColumn