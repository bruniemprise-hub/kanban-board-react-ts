import type { KanbanCard, Priority } from '../store/useKanbanStore'

// Ordena cards por prioridade
export const sortByPriority = (cards: KanbanCard[]): KanbanCard[] => {
  const order: Record<Priority, number> = {
    high:   0,
    medium: 1,
    low:    2,
  }
  return [...cards].sort((a, b) => order[a.priority] - order[b.priority])
}

// Formata data relativa
export const timeAgo = (dateStr: string): string => {
  const date = new Date(dateStr)
  const now  = new Date()
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diff < 60)      return 'agora mesmo'
  if (diff < 3600)    return `${Math.floor(diff / 60)}min atrás`
  if (diff < 86400)   return `${Math.floor(diff / 3600)}h atrás`
  return                    `${Math.floor(diff / 86400)}d atrás`
}

// Cores das tags
export const tagColors = [
  'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'bg-pink-500/10 text-pink-400 border-pink-500/20',
  'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'bg-teal-500/10 text-teal-400 border-teal-500/20',
]

export const getTagColor = (tag: string): string => {
  const index = tag.charCodeAt(0) % tagColors.length
  return tagColors[index]
}