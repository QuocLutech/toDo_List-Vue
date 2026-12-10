import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'todos'

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function useToDoList() {
  const todos = ref(loadTodos())
  const filter = ref('all')

  const visibleTodos = computed(() => {
    if (filter.value === 'pending') return todos.value.filter((t) => !t.done)
    if (filter.value === 'done') return todos.value.filter((t) => t.done)
    return todos.value
  })
  const remaining = computed(() => todos.value.filter((t) => !t.done).length)
  const hasDone = computed(() => todos.value.some((t) => t.done))

  function addTodo(text) {
    todos.value.push({ id: Date.now(), text, done: false })
  }
  function removeTodo(id) {
    todos.value = todos.value.filter((t) => t.id !== id)
  }
  function clearDone() {
    todos.value = todos.value.filter((t) => !t.done)
  }

  watch(todos, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true })

  return { filter, visibleTodos, remaining, hasDone, addTodo, removeTodo, clearDone }
}
