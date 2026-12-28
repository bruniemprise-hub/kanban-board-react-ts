import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS }         from '@dnd-kit/utilities'
import type { KanbanCard as KanbanCardType } from '../store/useKanbanStore'
import { priorityConfig } from '../store/useKanbanStore'
import { timeAgo, getTagColor } from '../utils/kanban.utils'

interface KanbanCardProps {
  card:    KanbanCardType
  onClick: (card: KanbanCardType) => void
  isDragging?: boolean
}

const KanbanCard: React.FC<KanbanCardProps> = ({
  card, onClick, isDragging = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: card.id })

  const style = {
    transform:  CSS.Transform.toString(transform),
    transition,
    opacity:    isSortableDragging ? 0.4 : 1,
  }

  const priority = priorityConfig[card.priority]

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-gray-800 border border-gray-700 rounded-xl p-4
                  cursor-grab active:cursor-grabbing
                  hover:border-gray-600 hover:shadow-lg
                  transition-all duration-200 group
                  ${isDragging ? 'shadow-2xl rotate-2 scale-105' : ''}
                  ${isSortableDragging ? 'opacity-40' : ''}`}
      {...attributes}
      {...listeners}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-white font-semibold text-sm leading-snug flex-1">
          {card.title}
        </h3>
        <span
          className={`tag ${priority.class} flex-shrink-0`}
          title={`Prioridade ${priority.label}`}
        >
          {priority.icon}
        </span>
      </div>

      {/* Descrição */}
      {card.description && (
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
          {card.description}
        </p>
      )}

      {/* Tags */}
      {card.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {card.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={`tag border ${getTagColor(tag)} text-xs`}
            >
              {tag}
            </span>
          ))}
          {card.tags.length > 3 && (
            <span className="tag bg-gray-700 text-gray-400 text-xs">
              +{card.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-700/50">
        <span className="text-gray-600 text-xs">
          {timeAgo(card.updatedAt)}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onClick(card)
          }}
          className="opacity-0 group-hover:opacity-100 text-gray-500
                     hover:text-white text-xs px-2 py-1 rounded-lg
                     hover:bg-gray-700 transition-all duration-200"
          onPointerDown={(e) => e.stopPropagation()}
        >
          ✏️ Editar
        </button>
      </div>
    </div>
  )
}

export default KanbanCard