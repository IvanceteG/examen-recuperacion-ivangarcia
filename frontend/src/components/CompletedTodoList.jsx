import TodoItem from './TodoItem'

function CompletedTodoList({ todos, onToggleCompleted, onEdit, onDelete }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-semibold text-lg">Tasques completades</h2>
          <p className="text-sm text-slate-500">Històric de tasques finalitzades</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-emerald-700">Completades</span>
        </div>
      </div>
      {todos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
          No hi ha tasques completades encara
        </div>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggleCompleted={() => onToggleCompleted(todo)}
              onEdit={() => onEdit(todo)}
              onDelete={() => onDelete(todo.id)}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default CompletedTodoList
