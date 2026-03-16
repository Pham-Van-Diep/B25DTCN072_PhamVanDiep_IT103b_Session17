const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
  { id: 5, task: "Mua phong bao lì xì", done: false },
  { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

const todoListEl = document.getElementById("todoList");
const newTaskInput = document.getElementById("newTaskInput");
const addBtn = document.getElementById("addBtn");

let todos = JSON.parse(localStorage.getItem("myTodos"));

if (!todos || !Array.isArray(todos)) {
  todos = initialTodos;
  localStorage.setItem("myTodos", JSON.stringify(todos));
}

function getNextId() {
  return todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
}

function saveAndRender() {
  localStorage.setItem("myTodos", JSON.stringify(todos));
  renderTodos();
}

function addNewTask() {
  const text = newTaskInput.value.trim();
  if (!text) return;

  todos.push({ id: getNextId(), task: text, done: false });
  saveAndRender();
  newTaskInput.value = "";
  newTaskInput.focus();
}

// Toggle trạng thái hoàn thành
function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveAndRender();
  }
}

// Xóa công việc
function deleteTask(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  if (confirm(`Bạn có chắc muốn xóa công việc "${todo.task}"?`)) {
    todos = todos.filter((t) => t.id !== id);
    saveAndRender();
  }
}

// Chỉnh sửa task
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
      if (todo) {
        todo.task = newText;
        saveAndRender();
      }
    } else {
      // Nếu rỗng → không lưu, render lại để quay về text cũ
      saveAndRender();
    }
  }

  function cancelEdit() {
    saveAndRender(); // render lại sẽ khôi phục text cũ
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  });

  // Click ra ngoài → lưu (hoặc có thể cancel tùy ý, ở đây chọn lưu)
  input.addEventListener("blur", saveEdit);
}

function renderTodos() {
  todoListEl.innerHTML = "";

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

    // Toggle done khi click checkbox hoặc text (không click vào input/edit)
    const checkEl = item.querySelector(".checkbox");
    const textEl = item.querySelector(".task-text");
    checkEl.addEventListener("click", () => toggleDone(todo.id));
    if (textEl) textEl.addEventListener("click", () => toggleDone(todo.id));

    // Nút chỉnh sửa
    item.querySelector(".edit-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      startEdit(todo.id, todo.task);
    });

    // Nút xóa
    item.querySelector(".delete-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTask(todo.id);
    });

    todoListEl.appendChild(item);
  });
}

// Thêm mới
addBtn.addEventListener("click", addNewTask);
newTaskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addNewTask();
  }
});

// Render lần đầu
renderTodos();
