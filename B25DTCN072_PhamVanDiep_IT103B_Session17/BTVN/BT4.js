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
  if (todos.length === 0) return 1;
  return Math.max(...todos.map((t) => t.id)) + 1;
}

function addNewTask() {
  const text = newTaskInput.value.trim();
  if (text === "") {
    newTaskInput.focus();
    return;
  }

  const newTodo = { id: getNextId(), task: text, done: false };
  todos.push(newTodo);
  saveAndRender();
  newTaskInput.value = "";
  newTaskInput.focus();
}

function deleteTask(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;

  if (confirm(`Bạn có chắc muốn xóa công việc "${todo.task}"?`)) {
    todos = todos.filter((t) => t.id !== id);
    saveAndRender();
  }
}

function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveAndRender();
  }
}

function saveAndRender() {
  localStorage.setItem("myTodos", JSON.stringify(todos));
  renderTodos();
}

function renderTodos() {
  todoListEl.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("div");
    item.className = "item";
    if (todo.done) item.classList.add("done");

    item.innerHTML = `
      <div class="checkbox">${todo.done ? "✓" : ""}</div>
      <span class="task-text">${todo.task}</span>
      <button class="delete-btn" title="Xóa công việc">🗑</button>
    `;

    // Click checkbox hoặc text → toggle done
    const checkEl = item.querySelector(".checkbox");
    const textEl = item.querySelector(".task-text");
    checkEl.addEventListener("click", () => toggleDone(todo.id));
    textEl.addEventListener("click", () => toggleDone(todo.id));

    // Click nút xóa
    item.querySelector(".delete-btn").addEventListener("click", (e) => {
      e.stopPropagation(); // Ngăn toggle khi click xóa
      deleteTask(todo.id);
    });

    todoListEl.appendChild(item);
  });
}

// Xử lý thêm mới
addBtn.addEventListener("click", addNewTask);
newTaskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addNewTask();
  }
});

// Render lần đầu
renderTodos();
