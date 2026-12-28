import React, { useEffect, useState } from 'react'
import useKanbanStore, {
  COLUMNS,
  priorityConfig,
  type ColumnId,
  type KanbanCard,
  type Priority,
} from '../store/useKanbanStore'

interface CardModalProps {
  card: KanbanCard | null
  defaultCol: ColumnId
  onClose: () => void
}

const CardModal: React.FC<CardModalProps> = ({
  card,
  defaultCol,
  onClose,
}) => {
  const addCard = useKanbanStore((state) => state.addCard)
  const updateCard = useKanbanStore((state) => state.updateCard)
  const deleteCard = useKanbanStore((state) => state.deleteCard)
  const moveCard = useKanbanStore((state) => state.moveCard)

  const [title, setTitle] = useState(card?.title ?? '')
  const [description, setDescription] = useState(card?.description ?? '')
  const [priority, setPriority] = useState<Priority>(card?.priority ?? 'medium')
  const [tags, setTags] = useState(card?.tags.join(', ') ?? '')
  const [columnId, setColumnId] = useState<ColumnId>(
    card?.columnId ?? defaultCol,
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    if (!title.trim()) return

    const formData = {
      title,
      description,
      priority,
      tags,
    }

    if (card) {
      updateCard(card.id, formData)
      if (columnId !== card.columnId) moveCard(card.id, columnId)
    } else {
      addCard(columnId, formData)
    }

    onClose()
  }

  const handleDelete = () => {
    if (!card) return
    deleteCard(card.id)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-xl border border-gray-700 bg-gray-900 p-6 shadow-2xl"
      >
        <h2 className="mb-5 text-lg font-bold text-white">
          {card ? 'Editar card' : 'Novo card'}
        </h2>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm text-gray-300">Título</span>
            <input
              autoFocus
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-300">Descrição</span>
            <textarea
              rows={4}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="w-full resize-none rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
            />
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="mb-1 block text-sm text-gray-300">Coluna</span>
              <select
                value={columnId}
                onChange={(event) =>
                  setColumnId(event.target.value as ColumnId)
                }
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
              >
                {COLUMNS.map((column) => (
                  <option key={column.id} value={column.id}>
                    {column.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-sm text-gray-300">Prioridade</span>
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as Priority)
                }
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
              >
                {(Object.keys(priorityConfig) as Priority[]).map((value) => (
                  <option key={value} value={value}>
                    {priorityConfig[value].label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-sm text-gray-300">
              Tags (separadas por vírgula)
            </span>
            <input
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-white outline-none focus:border-blue-500"
              placeholder="frontend, design"
            />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-between">
          {card ? (
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
            >
              Excluir
            </button>
          ) : (
            <span />
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-gray-300 hover:bg-gray-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
            >
              {card ? 'Salvar' : 'Adicionar'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CardModal