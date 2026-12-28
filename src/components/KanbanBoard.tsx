import React from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import useKanbanStore  from '../store/useKanbanStore'
import type { KanbanCard } from '../store/useKanbanStore'
import KanbanColumn    from './KanbanColumn'
import KanbanCardComponent from './KanbanCard'
import { useKanbanDnd }   from '../hooks/useKanbanDnd'

interface KanbanBoardProps {
  onAddCard:  (columnId: string) => void
  onEditCard: (card: KanbanCard) => void
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  onAddCard, onEditCard,
}) => {
  const { columns, getCardsByColumn } = useKanbanStore()
  const {
    activeCard,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  } = useKanbanDnd()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Precisa arrastar 8px para ativar
      },
    })
  )

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-5 overflow-x-auto pb-6 px-4 pt-4
                      scrollbar-thin min-h-screen">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            cards={getCardsByColumn(column.id)}
            onAddCard={onAddCard}
            onEditCard={onEditCard}
          />
        ))}
      </div>

      {/* Card sendo arrastado */}
      <DragOverlay dropAnimation={{
        duration: 200,
        easing:   'cubic-bezier(0.18, 0.67, 0.6, 1.22)',
      }}>
        {activeCard ? (
          <KanbanCardComponent
            card={activeCard}
            onClick={() => {}}
            isDragging
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

export default KanbanBoard