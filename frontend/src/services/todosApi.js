const baseUrl = 'http://localhost:3001/todos'

async function request(url, options = {}) {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error('API error')
  }
  return response.json()
}

async function getTodos() {
  return request(baseUrl)
}

async function createTodo(data) {
  return request(baseUrl, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data),
  })
}

async function updateTodo(id, data) {
  return request(`${baseUrl}/${id}`, {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data),
  })
}

async function deleteTodo(id) {
  await request(`${baseUrl}/${id}`, {
    method: 'DELETE',
  })
}

const todosApi = { getTodos, createTodo, updateTodo, deleteTodo}

export default todosApi