import React from 'react'
import useKanbanStore from '../store/useKanbanStore'

interface NavbarProps {
  onAddCard: () => void
}

const Navbar: React.FC<NavbarProps> = ({ onAddCard }) => {
  const { cards, columns } = useKanbanStore()

  const totalDone = cards.filter((c) => c.columnId === 'done').length
  const progress  = cards.length > 0
    ? Math.round((totalDone / cards.length) * 100)
    : 0

  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 sticky top-0 z-40">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center
                          justify-center text-lg shadow-lg shadow-blue-600/30">
            🎯
          </div>
          <div className="hidden sm:block">
            <h1 className="text-white font-black text-lg leading-none">
              Kanban Board
            </h1>
            <p className="text-gray-500 text-xs">
              {cards.length} cards · {columns.length} colunas
            </p>
          </div>
        </div>

        {/* Progresso */}
        <div className="hidden md:flex items-center gap-3 flex-1 max-w-xs">
          <span className="text-gray-400 text-xs whitespace-nowrap">
            Progresso geral
          </span>
          <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-blue-400 text-xs font-bold whitespace-nowrap">
            {progress}%
          </span>
        </div>

        {/* Stats */}
        <div className="hidden lg:flex items-center gap-4">
          {[
            { label: 'A Fazer',       value: cards.filter((c) => c.columnId === 'todo').length,        color: 'text-gray-400' },
            { label: 'Em Progresso',  value: cards.filter((c) => c.columnId === 'in-progress').length, color: 'text-blue-400' },
            { label: 'Em Revisão',    value: cards.filter((c) => c.columnId === 'review').length,      color: 'text-yellow-400' },
            { label: 'Concluído',     value: cards.filter((c) => c.columnId === 'done').length,        color: 'text-green-400' },
          ].map(({ label, value, color }) => (
            <div key={label} className="text-center">
              <p className={`font-black text-lg leading-none ${color}`}>{value}</p>
              <p className="text-gray-600 text-xs">{label}</p>
            </div>
          ))}
        </div>

        {/* Ação */}
        <button onClick={onAddCard} className="btn-primary">
          ➕ Novo Card
        </button>
      </div>
    </nav>
  )
}

export default Navbar