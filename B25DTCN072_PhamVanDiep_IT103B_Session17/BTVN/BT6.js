// Dữ liệu ban đầu
const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
  { id: 5, task: "Mua phong bao lì xì", done: false },
  { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

const todoListEl = document.getElementById("todoList");
const statsEl = document.getElementById("stats");
const newTaskInput = document.getElementById("newTaskInput");
const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

let todos = JSON.parse(localStorage.getItem("myTodos")) || initialTodos;
if (!Array.isArray(todos)) todos = initialTodos;

function saveTodos() {
  localStorage.setItem("myTodos", JSON.stringify(todos));
}

function getStats() {
  const total = todos.length;
  const completed = todos.filter((t) => t.done).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { total, completed, percent };
}

function updateStats() {
  const { total, completed, percent } = getStats();
  statsEl.textContent = `Tổng công việc: ${total} | Đã hoàn thành: ${completed} (${percent}%)`;
}

function getNextId() {
  return todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
}

function addNewTask() {
  const text = newTaskInput.value.trim();
  if (!text) return;

  todos.push({ id: getNextId(), task: text, done: false });
  saveTodos();
  renderTodos();
  newTaskInput.value = "";
  newTaskInput.focus();
}

function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveTodos();
    renderTodos();
  }
}

function deleteTask(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  if (confirm(`Bạn có chắc muốn xóa công việc "${todo.task}"?`)) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    renderTodos();
  }
}

function clearAll() {
  if (
    confirm(
      "Bạn có chắc chắn muốn XÓA TOÀN BỘ công việc chuẩn bị Tết không?\nHành động này không thể hoàn tác.",
    )
  ) {
    todos = [];
    saveTodos();
    renderTodos();
  }
}

function startEdit(id, currentText) {
  const item = todoListEl.querySelector(`[data-id="${id}"]`);
  if (!item) return;

  const taskContainer = item.querySelector(".task-container");
  taskContainer.innerHTML = `
    <input type="text" class="edit-input" value="${currentText.replace(/"/g, "&quot;")}" />
  `;

  const input = taskContainer.querySelector(".edit-input");
  input.focus();
  input.select();

  function saveEdit() {
    const newText = input.value.trim();
    if (newText) {
      const todo = todos.find((t) => t.id === id);
      if (todo) todo.task = newText;
    }
    saveTodos();
    renderTodos();
  }

  function cancelEdit() {
    renderTodos();
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  });

  input.addEventListener("blur", saveEdit);
}

function renderTodos() {
  todoListEl.innerHTML = "";

  if (todos.length === 0) {
    todoListEl.innerHTML = `
      <div class="empty-state">
        Chưa có công việc nào. Hãy thêm mới nhé!
      </div>
    `;
    updateStats();
    return;
  }

  todos.forEach((todo) => {
    const item = document.createElement("div");
    item.className = `item ${todo.done ? "done" : ""}`;
    item.dataset.id = todo.id;

    item.innerHTML = `
      <div class="checkbox">${todo.done ? "✓" : ""}</div>
      <div class="task-container">
        <span class="task-text">${todo.task}</span>
      </div>
      <div class="actions">
        <button class="edit-btn" title="Chỉnh sửa">✏️</button>
        <button class="delete-btn" title="Xóa">🗑</button>
      </div>
    `;

    const checkEl = item.querySelector(".checkbox");
    const textEl = item.querySelector(".task-text");
    checkEl.addEventListener("click", () => toggleDone(todo.id));
    if (textEl) textEl.addEventListener("click", () => toggleDone(todo.id));

    item.querySelector(".edit-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      startEdit(todo.id, todo.task);
    });

    item.querySelector(".delete-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTask(todo.id);
    });

    todoListEl.appendChild(item);
  });

  updateStats();
}

// Sự kiện
addBtn.addEventListener("click", addNewTask);
newTaskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addNewTask();
  }
});

clearAllBtn.addEventListener("click", clearAll);

// Khởi tạo
renderTodos();
