import { create } from 'zustand'

// ===== TIPOS =====
export type ColumnId =
  | 'todo'
  | 'in-progress'
  | 'review'
  | 'done'

export type Priority = 'low' | 'medium' | 'high'

export interface KanbanCard {
  id:          string
  columnId:    ColumnId
  title:       string
  description: string
  priority:    Priority
  tags:        string[]
  createdAt:   string
  updatedAt:   string
}

export interface KanbanColumn {
  id:    ColumnId
  title: string
  icon:  string
  color: string
  limit: number | null
}

export interface CardFormData {
  title:       string
  description: string
  priority:    Priority
  tags:        string
}

interface KanbanStore {
  cards:    KanbanCard[]
  columns:  KanbanColumn[]
  addCard:    (columnId: ColumnId, data: CardFormData) => void
  updateCard: (id: string, data: Partial<CardFormData>) => void
  deleteCard: (id: string) => void
  moveCard:   (cardId: string, toColumnId: ColumnId, toIndex?: number) => void
  reorderCard:(columnId: ColumnId, fromIndex: number, toIndex: number) => void
  getCardsByColumn: (columnId: ColumnId) => KanbanCard[]
}

// ===== COLUNAS =====
export const COLUMNS: KanbanColumn[] = [
  {
    id:    'todo',
    title: 'A Fazer',
    icon:  '📋',
    color: 'border-gray-600',
    limit: null,
  },
  {
    id:    'in-progress',
    title: 'Em Progresso',
    icon:  '🔄',
    color: 'border-blue-500',
    limit: 5,
  },
  {
    id:    'review',
    title: 'Em Revisão',
    icon:  '👀',
    color: 'border-yellow-500',
    limit: 3,
  },
  {
    id:    'done',
    title: 'Concluído',
    icon:  '✅',
    color: 'border-green-500',
    limit: null,
  },
]

// ===== CONFIGS DE PRIORIDADE =====
export const priorityConfig: Record<Priority, {
  label: string
  icon:  string
  class: string
}> = {
  high:   { label: 'Alta',   icon: '🔴', class: 'priority-high' },
  medium: { label: 'Média',  icon: '🟡', class: 'priority-medium' },
  low:    { label: 'Baixa',  icon: '🟢', class: 'priority-low' },
}

// ===== CARDS INICIAIS =====
const INITIAL_CARDS: KanbanCard[] = [
  {
    id:          'card-1',
    columnId:    'todo',
    title:       'Criar landing page',
    description: 'Desenvolver a página inicial do produto com seções hero, features e CTA.',
    priority:    'high',
    tags:        ['frontend', 'design'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
  {
    id:          'card-2',
    columnId:    'todo',
    title:       'Configurar banco de dados',
    description: 'Setup do PostgreSQL com Prisma ORM e migrations iniciais.',
    priority:    'medium',
    tags:        ['backend', 'database'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
  {
    id:          'card-3',
    columnId:    'todo',
    title:       'Documentação da API',
    description: 'Criar documentação Swagger para todos os endpoints.',
    priority:    'low',
    tags:        ['docs'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
  {
    id:          'card-4',
    columnId:    'in-progress',
    title:       'Sistema de autenticação',
    description: 'Implementar login/registro com JWT e refresh tokens.',
    priority:    'high',
    tags:        ['auth', 'security'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
  {
    id:          'card-5',
    columnId:    'in-progress',
    title:       'Dashboard analytics',
    description: 'Criar gráficos e métricas do painel administrativo.',
    priority:    'medium',
    tags:        ['frontend', 'charts'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
  {
    id:          'card-6',
    columnId:    'review',
    title:       'Testes unitários',
    description: 'Cobertura de testes com Vitest para os serviços principais.',
    priority:    'medium',
    tags:        ['testing'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
  {
    id:          'card-7',
    columnId:    'done',
    title:       'Setup do projeto',
    description: 'Configuração inicial do monorepo com workspaces.',
    priority:    'low',
    tags:        ['devops'],
    createdAt:   new Date().toISOString(),
    updatedAt:   new Date().toISOString(),
  },
]

// ===== LOCALSTORAGE =====
const STORAGE_KEY = 'kanban-board-cards'

const loadFromStorage = (): KanbanCard[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? (JSON.parse(data) as KanbanCard[]) : INITIAL_CARDS
  } catch {
    return INITIAL_CARDS
  }
}

const saveToStorage = (cards: KanbanCard[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
  } catch {
    console.error('Erro ao salvar no localStorage')
  }
}

// ===== UTILS =====
const generateId = (): string =>
  `card-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`

const parseTags = (tags: string): string[] =>
  tags
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length > 0)

// ===== STORE =====
const useKanbanStore = create<KanbanStore>((set, get) => ({
  cards:   loadFromStorage(),
  columns: COLUMNS,

  addCard: (columnId: ColumnId, data: CardFormData) => {
    const newCard: KanbanCard = {
      id:          generateId(),
      columnId,
      title:       data.title.trim(),
      description: data.description.trim(),
      priority:    data.priority,
      tags:        parseTags(data.tags),
      createdAt:   new Date().toISOString(),
      updatedAt:   new Date().toISOString(),
    }

    set((state) => {
      const updated = [...state.cards, newCard]
      saveToStorage(updated)
      return { cards: updated }
    })
  },

  updateCard: (id: string, data: Partial<CardFormData>) => {
    set((state) => {
      const updated = state.cards.map((card) =>
        card.id === id
          ? {
              ...card,
              ...(data.title       !== undefined && { title:       data.title.trim() }),
              ...(data.description !== undefined && { description: data.description.trim() }),
              ...(data.priority    !== undefined && { priority:    data.priority }),
              ...(data.tags        !== undefined && { tags:        parseTags(data.tags) }),
              updatedAt: new Date().toISOString(),
            }
          : card
      )
      saveToStorage(updated)
      return { cards: updated }
    })
  },

  deleteCard: (id: string) => {
    set((state) => {
      const updated = state.cards.filter((c) => c.id !== id)
      saveToStorage(updated)
      return { cards: updated }
    })
  },

  moveCard: (cardId: string, toColumnId: ColumnId) => {
    set((state) => {
      const updated = state.cards.map((card) =>
        card.id === cardId
          ? { ...card, columnId: toColumnId, updatedAt: new Date().toISOString() }
          : card
      )
      saveToStorage(updated)
      return { cards: updated }
    })
  },

  reorderCard: (columnId: ColumnId, fromIndex: number, toIndex: number) => {
    set((state) => {
      const columnCards = state.cards.filter((c) => c.columnId === columnId)
      const otherCards  = state.cards.filter((c) => c.columnId !== columnId)

      const reordered = [...columnCards]
      const [moved]   = reordered.splice(fromIndex, 1)
      reordered.splice(toIndex, 0, moved)

      const updated = [...otherCards, ...reordered]
      saveToStorage(updated)
      return { cards: updated }
    })
  },

  getCardsByColumn: (columnId: ColumnId) => {
    return get().cards.filter((c) => c.columnId === columnId)
  },
}))

export default useKanbanStore