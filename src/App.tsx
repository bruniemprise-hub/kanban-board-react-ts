import React, { useState } from 'react'
import Navbar      from './components/Navbar'
import KanbanBoard from './components/KanbanBoard'
import CardModal   from './components/CardModal'
import type { KanbanCard, ColumnId } from './store/useKanbanStore'

interface ModalState {
  isOpen:   boolean
  card:     KanbanCard | null
  columnId: ColumnId
}

const App: React.FC = () => {
  const [modal, setModal] = useState<ModalState>({
    isOpen:   false,
    card:     null,
    columnId: 'todo',
  })

  const openAddModal = (columnId: string = 'todo') => {
    setModal({ isOpen: true, card: null, columnId: columnId as ColumnId })
  }

  const openEditModal = (card: KanbanCard) => {
    setModal({ isOpen: true, card, columnId: card.columnId })
  }

  const closeModal = () => {
    setModal({ isOpen: false, card: null, columnId: 'todo' })
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar onAddCard={() => openAddModal()} />
      <main>
        <KanbanBoard
          onAddCard={openAddModal}
          onEditCard={openEditModal}
        />
      </main>
      {modal.isOpen && (
        <CardModal
          card={modal.card}
          defaultCol={modal.columnId}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default App