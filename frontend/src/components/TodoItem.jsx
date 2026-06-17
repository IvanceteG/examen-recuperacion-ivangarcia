function TodoItem({ todo, onToggleCompleted, onEdit, onDelete }) {
  const priorityStyle = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    low: 'bg-slate-100 text-slate-600 border-slate-200',
  }[todo.priority] || 'bg-slate-100 text-slate-600 border-slate-200'

  return (
    <li className={`rounded-xl border ${todo.completed ? 'border-slate-200 bg-slate-50' : 'border-slate-200 bg-white'} p-3`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={onToggleCompleted}
            className="mt-1 h-4 w-4 rounded border-slate-300"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className={`text-sm font-semibold ${todo.completed ? 'line-through text-slate-500' : ''}`}>{todo.title}</p>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium border ${priorityStyle}`}>{todo.priority}</span>
              <span className="text-xs text-slate-500">{formatDate(todo.createdAt)}</span>
            </div>
            <p className="text-xs text-slate-500">id: {todo.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:bg-slate-50"
          >
            Editar
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100"
          >
            Eliminar
          </button>
        </div>
      </div>
    </li>
  )
}

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return date.toLocaleDateString('es-ES')
}

export default TodoItem