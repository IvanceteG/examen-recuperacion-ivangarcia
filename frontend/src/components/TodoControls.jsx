function TodoControls({ filter, search, sort, onFilter, onSearch, onSort }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
      <div className="md:col-span-5">
        <label className="block text-sm font-medium text-slate-700">Filtres</label>
        <div className="mt-1 inline-flex rounded-lg border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => onFilter('all')}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${filter === 'all' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            Totes
          </button>
          <button
            type="button"
            onClick={() => onFilter('pending')}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${filter === 'pending' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            Pendents
          </button>
          <button
            type="button"
            onClick={() => onFilter('done')}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${filter === 'done' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            Completades
          </button>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Nota: encara que hi hagi filtre, <strong>pendents</strong> i <strong>completades</strong> s'han de renderitzar en components o llistes distintes.
        </p>
      </div>
      <div className="md:col-span-4">
        <label htmlFor="search" className="block text-sm font-medium text-slate-700">Cerca</label>
        <input
          id="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          type="text"
          placeholder="Buscar por título..."
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
        />
      </div>
      <div className="md:col-span-3">
        <label htmlFor="sort" className="block text-sm font-medium text-slate-700">Ordenació</label>
        <select
          id="sort"
          value={sort}
          onChange={(event) => onSort(event.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
        >
          <option value="createdAt_desc">Data (noves primeres)</option>
          <option value="createdAt_asc">Data (antigues primeres)</option>
          <option value="priority_desc">Prioritat (alta primera)</option>
          <option value="priority_asc">Prioritat (baixa primera)</option>
          <option value="title_asc">Titol (A-Z)</option>
          <option value="title_desc">Titol (Z-A)</option>
        </select>
      </div>
    </div>
  )
}

export default TodoControls
