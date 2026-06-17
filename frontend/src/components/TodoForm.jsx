import { useState } from 'react'

const initialForm = { title: '', priority: 'medium' }

function TodoForm({ onCreate }) {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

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
    onCreate({
      title: form.title.trim(),
      priority: form.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    })
    setForm(initialForm)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-3">
      <div className="md:col-span-7">
        <label htmlFor="title" className="block text-sm font-medium text-slate-700">Titol</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          type="text"
          placeholder="Ej: Preparar examen de React"
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
        />
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      </div>
      <div className="md:col-span-3">
        <label htmlFor="priority" className="block text-sm font-medium text-slate-700">Prioritat</label>
        <select
          id="priority"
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
      <div className="md:col-span-2 flex items-end">
        <button
          type="submit"
          className="w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60"
        >
          Afegir
        </button>
      </div>
    </form>
  )
}

export default TodoForm
