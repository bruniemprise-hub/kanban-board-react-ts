🗂️ Kanban Board (React + TypeScript)

A fully interactive Kanban board with drag-and-drop between columns, card management modal, priority badges and WIP limits — built with @dnd-kit and Zustand.

## 🚀 Tech Stack
- React 18
- TypeScript
- Zustand (global state)
- @dnd-kit/core + @dnd-kit/sortable (drag and drop)
- Tailwind CSS v3
- localStorage (persistence)

## ✨ Features
- 4 columns: To Do, In Progress, Review, Done
- Drag and drop cards between and within columns
- DragOverlay ghost card during dragging
- Create, edit and delete cards via modal
- Priority badges (low / medium / high / urgent)
- Tag system per card
- WIP limits with visual indicator per column
- Progress bar showing overall completion
- Data persisted in localStorage

## 📦 Getting Started
```bash
git clone https://github.com/bruniemprise-hub/kanban-board-react-ts.git
cd kanban-board-react-ts
npm install
npm run dev
