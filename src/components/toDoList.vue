<script setup>
import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'todos'

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

const todos = ref(loadTodos())
const newTodo = ref('')
const filter = ref('all')
const filters = [
  { value: 'all', label: 'tat ca' },
  { value: 'pending', label: 'chua xong' },
  { value: 'done', label: 'da xong' },
]

const visibleTodos = computed(() => {
  if (filter.value === 'pending') return todos.value.filter((t) => !t.done)
  if (filter.value === 'done') return todos.value.filter((t) => t.done)
  return todos.value
})

const remainingTodo = computed(() => todos.value.filter((t) => !t.done).length)

const hasDone = computed(() => todos.value.some((t) => t.done))
function clearDone() {
  todos.value = todos.value.filter((t) => !t.done)
}

function addTodo() {
  const text = newTodo.value.trim()
  if (text === '') return
  todos.value.push({ id: Date.now(), text, done: false })
  newTodo.value = ''
}

function removeTodo(id) {
  todos.value = todos.value.filter((t) => t.id !== id)
}

const editID = ref(null)
const editText = ref('')
const vFocus = {
  mounted: (el) => el.focus(),
}

function startEdit(todo) {
  editID.value = todo.id
  editText.value = todo.text
}

function saveEdit(todo) {
  if (editID.value !== todo.id) return
  const text = editText.value.trim()
  if (text !== '') todo.text = text
  editID.value = null
}

function cacelEdit() {
  editID.value = null
}

watch(todos, (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)), { deep: true })
</script>

<template>
  <main>
    <h1>Todo List</h1>
    <form @submit.prevent="addTodo">
      <input type="text" placeholder="nhap work" v-model="newTodo" required />
      <button type="submit">them</button>
    </form>

    <div class="filter">
      <button
        v-for="f in filters"
        :key="f.value"
        :class="{ active: filter === f.value }"
        @click="filter = f.value"
      >
        {{ f.label }}
      </button>
    </div>

    <ul class="todo-list">
      <li v-for="t in visibleTodos" :key="t.id" :class="{ done: t.done }">
        <input v-model="t.done" type="checkbox" />
        <input
          v-if="editID === t.id"
          v-model="editText"
          v-focus
          class="edit-input"
          @keyup.enter="saveEdit(t)"
          @keyup.esc="cacelEdit"
          @blur="saveEdit(t)"
        />

        <span v-else :title="t.text" @dblclick="startEdit(t)">{{ t.text }}</span>
        <button type="button" @click="removeTodo(t.id)">X</button>
      </li>
    </ul>

    <p v-if="visibleTodos.length === 0">chua co cong viec nao</p>

    <footer class="todo-footer">
      <span>{{ remainingTodo }} viec con lai</span>
      <button v-if="hasDone" type="button" @click="clearDone">xoa viec da xong</button>
    </footer>
  </main>
</template>

<style scoped>
.todo-list li.done span {
  text-decoration: line-through;
  color: var(--muted);
  flex: 1;
  min-width: 0;
}

.filter button {
  flex: 1;
  padding: 8px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}
.filter button.active {
  background: var(--primary);
  border-color: var(--primary);
  color: burlywood;
}

h1 {
  text-align: center;
}

main {
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  margin: 0 auto;
  background: lightyellow;
}

form {
  background-color: aquamarine;
  border: 5px solid tomato;
  padding: 20px;
}

.filter {
  margin: 10px auto;
  display: flex;
  background-color: cadetblue;
}

.todo-list {
  background-color: #e5e7eb;
  height: 240px; /*co dinh chieu cao */
  overflow-y: auto; /*them thanh cuon khi bi tran */
  list-style: none;
  padding: 10px 8px;
}

.todo-list li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 5px;
  background-color: thistle;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}

.todo-list li:hover {
  background-color: #f8fafc; /* Đổi nền nhẹ khi rê chuột */
  border-color: #94a3b8; /* Viền đậm hơn một chút */
}

.todo-list li span,
.todo-list li .edit-input {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.todo-list li span {
  flex: 1;
  min-width: 0;
  white-space: nowrap; /* Không cho chữ xuống dòng */
  overflow: hidden; /* Ẩn phần chữ tràn ra ngoài */
  text-overflow: ellipsis; /* Hiển thị dấu ... ở cuối */
}

.todo-list li button {
  flex-shrink: 0;
  cursor: pointer;
}

footer {
  display: flex;
  justify-content: space-between; /* Đẩy chữ sang trái, nút sang phải */
  align-items: center; /* Căn thẳng hàng theo chiều dọc */
  gap: 8px;
}

.todo-footer span {
  border: 1px solid #000;
  text-align: center;
  width: 120px;
  background-color: burlywood;
}

input:focus {
  outline: 2px solid dodgerblue;
  background: #eef6ff;
}
</style>
