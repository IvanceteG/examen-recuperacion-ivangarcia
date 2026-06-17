import { useState, useMemo, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import PendingTodoList from './components/PendingTodoList'
import TodoControls from './components/TodoControls'
import EditTodoModal from './components/EditTodoModal'
import TodoItem from './components/TodoItem'
import CompletedTodoList from './components/CompletedTodoList'
import todosApi from './services/todosApi'

const initialFilter = 'all'
const initialSort = 'createdAt_desc'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState(initialFilter)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState(initialSort)
  const [editingTodo, setEditingTodo] = useState(null)

  useEffect(() => {
    loadTodos()
  }, [])

  async function loadTodos() {
    setLoading(true)
    setError('')
    try {
      const data = await todosApi.getTodos()
      setTodos(data)
    } catch (err) {
      setError('No se pudo cargar la API')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateTodo(todo) {
    try {
      const newTodo = await todosApi.createTodo(todo)
      setTodos((prev) => [newTodo, ...prev])
    } catch (err) {
      setError('No se pudo crear la tarea')
    }
  }

  async function handleToggleCompleted(todo) {
    try {
      const updated = await todosApi.updateTodo(todo.id, {
        completed: !todo.completed,
      })
      setTodos((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
    } catch (err) {
      setError('No se pudo actualizar la tarea')
    }
  }

  async function handleUpdateTodo(id, changes) {
    try {
      const updated = await todosApi.updateTodo(id, changes)
      setTodos((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
      setEditingTodo(null)
    } catch (err) {
      setError('No se pudo guardar la tarea')
    }
  }

  async function handleDeleteTodo(id) {
    const confirmed = window.confirm('¿Eliminar esta tarea?')
    if (!confirmed) return
    try {
      await todosApi.deleteTodo(id)
      setTodos((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      setError('No se pudo eliminar la tarea')
    }
  }

  const filteredTodos = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return todos
      .filter((todo) => {
        if (!normalizedSearch) return true
        return todo.title.toLowerCase().includes(normalizedSearch)
      })
      .filter((todo) => {
        if (filter === 'all') return true
        if (filter === 'pending') return !todo.completed
        if (filter === 'done') return todo.completed
        return true
      })
      .sort((a, b) => {
        if (sort === 'createdAt_desc') return new Date(b.createdAt) - new Date(a.createdAt)
        if (sort === 'createdAt_asc') return new Date(a.createdAt) - new Date(b.createdAt)
        if (sort === 'priority_desc') return comparePriority(b.priority, a.priority)
        if (sort === 'priority_asc') return comparePriority(a.priority, b.priority)
        if (sort === 'title_asc') return a.title.localeCompare(b.title)
        if (sort === 'title_desc') return b.title.localeCompare(a.title)
        return 0
      })
  }, [todos, filter, search, sort])

  const pendingTodos = filteredTodos.filter((todo) => !todo.completed)
  const completedTodos = filteredTodos.filter((todo) => todo.completed)

  const counts = {
    total: todos.length,
    pending: todos.filter((todo) => !todo.completed).length,
    done: todos.filter((todo) => todo.completed).length,
  }
  return (
    <div className='min-h-screen bg-slate-50'>
      <header className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Todo List</h1>
            <p className="text-sm text-slate-500">React + JSON Server (CRUD con persistencia)</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {loading && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">Cargando...</span>
            )}
            {error && (
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-700 border border-red-200">{error}</span>
            )}
            {!loading && !error && (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700 border border-emerald-200">Listo</span>
            )}
          </div>
        </div>
      </header>

      <main className='mx-auto max-w-5xl px-4 py-6 space-y-6'>
          <section className="bg-white border rounded-xl p-4 shadow-sm">
            <div className="flex items-start justify-between gap-4 flex-col sm:flex-row">
						<div className="w-full">
							<h2 className="font-semibold">Crear tasca</h2>
							<p className="text-sm text-slate-500">
								Afegeix una tasca nova amb prioritat.
							</p>
						</div>
					</div>
          <TodoForm onCreate={handleCreateTodo} />
          </section>

          <section className='bg-white border rounded-xl p-4 shadow-sm space-y-4"'>
            <div className='flex items-start justify-between gap-4 flex-col md:flex-row'>
              <div className="w-full">
							  <h2 className="font-semibold">Controls</h2>
							  <p className="text-sm text-slate-500">Filtra, cerca i ordena tasques.</p>
						  </div>
              <div className='flex gap-2 text-xs'>
                <span className='rounded-full border bg-slate-50 px-3 py-1 text-slate-700'>Total: {counts.total}</span>
                <span className='rounded-full border bg-slate-50 px-3 py-1 text-slate-700'>Pendientes: {counts.pending}</span>
                <span className='rounded-full border bg-slate-50 px-3 py-1 text-slate-700'>Completadas: {counts.done}</span>
              </div>
            </div>
            <TodoControls 
            filter={filter}
            search={search}
            sort={sort}
            onFilter={setFilter}
            onSearch={setSearch}
            onSort={setSort}
            />
          </section>

          <section className='bg-white border rounded-xl p-4 shadow-sm space-y-8'>
            <PendingTodoList
            todos={pendingTodos}
            onToggleCompleted={handleToggleCompleted}
            onEdit={setEditingTodo}
            onDelete={handleDeleteTodo}
            />
            <CompletedTodoList
            todos={completedTodos}
            onToggleCompleted={handleToggleCompleted}
            onEdit={setEditingTodo}
            onDelete={handleDeleteTodo}
            />
          </section>
      </main>

      <footer className="mt-10 border-t bg-white">
				<div
					className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
				>
					<p>API: <span className="font-mono">http://localhost:3001/todos</span></p>
					<p className="text-xs">
						UI IA9 - Examen recuperació
					</p>
				</div>
			</footer>

      <EditTodoModal
      todo={editingTodo}
      onClose={() => setEditingTodo(null)}
      onSave={handleUpdateTodo}
    />
    </div>
  )
}

function comparePriority(a, b) {
  const order = { high: 3, medium: 2, low: 1 }
  return (order[a] || 0) - (order[b] || 0)
}

export default App
