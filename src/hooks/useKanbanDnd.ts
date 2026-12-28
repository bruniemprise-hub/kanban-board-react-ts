import { useState } from 'react'
import type { DragEndEvent, DragOverEvent, DragStartEvent } from '@dnd-kit/core'
import useKanbanStore from '../store/useKanbanStore'
import type { ColumnId, KanbanCard } from '../store/useKanbanStore'

export const useKanbanDnd = () => {
  const { cards, moveCard, reorderCard, getCardsByColumn } = useKanbanStore()
  const [activeCard, setActiveCard] = useState<KanbanCard | null>(null)

  const handleDragStart = (event: DragStartEvent) => {
    const card = cards.find((c) => c.id === event.active.id)
    setActiveCard(card ?? null)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over) return

    const activeId = active.id as string
    const overId   = over.id   as string

    const activeCard = cards.find((c) => c.id === activeId)
    if (!activeCard) return

    // Verifica se o over é uma coluna
    const isOverColumn = ['todo', 'in-progress', 'review', 'done'].includes(overId)

    if (isOverColumn && activeCard.columnId !== overId) {
      moveCard(activeId, overId as ColumnId)
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveCard(null)

    if (!over) return

    const activeId = active.id as string
    const overId   = over.id   as string

    const activeCard = cards.find((c) => c.id === activeId)
    const overCard   = cards.find((c) => c.id === overId)

    if (!activeCard) return

    // Reorder dentro da mesma coluna
    if (overCard && activeCard.columnId === overCard.columnId) {
      const columnCards = getCardsByColumn(activeCard.columnId)
      const fromIndex   = columnCards.findIndex((c) => c.id === activeId)
      const toIndex     = columnCards.findIndex((c) => c.id === overId)

      if (fromIndex !== toIndex) {
        reorderCard(activeCard.columnId, fromIndex, toIndex)
      }
    }

    // Mover para coluna diferente
    const isOverColumn = ['todo', 'in-progress', 'review', 'done'].includes(overId)
    if (isOverColumn) {
      moveCard(activeId, overId as ColumnId)
    }
  }

  return {
    activeCard,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  }
}