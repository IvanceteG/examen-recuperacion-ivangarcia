import { useEffect, useState } from 'react'

function EditTodoModal({ todo, onClose, onSave }) {
  const [form, setForm] = useState({ title: '', priority: 'medium' })
  const [error, setError] = useState('')

  useEffect(() => {
    if (todo) {
      setForm({ title: todo.title, priority: todo.priority })
      setError('')
    }
  }, [todo])

  if (!todo) {
    return null
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.title.trim()) {
      setError('El título es obligatorio.')
      return
    }
    onSave(todo.id, { title: form.title.trim(), priority: form.priority })
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose}></div>
      <div className="relative w-full max-w-lg rounded-xl bg-white border shadow-lg">
        <div className="flex items-start justify-between p-4 border-b">
          <div>
            <h3 className="font-semibold">Editar tasca</h3>
            <p className="text-sm text-slate-500">Modifica titol y prioritat.</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-50">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-3">
          <div>
            <label htmlFor="edit-title" className="block text-sm font-medium text-slate-700">Titol</label>
            <input
              id="edit-title"
              name="title"
              value={form.title}
              onChange={handleChange}
              type="text"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            />
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
          </div>
          <div>
            <label htmlFor="edit-priority" className="block text-sm font-medium text-slate-700">Prioritat</label>
            <select
              id="edit-priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
            >
              Cancel·lar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60"
            >
              Desar canvis
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditTodoModal
