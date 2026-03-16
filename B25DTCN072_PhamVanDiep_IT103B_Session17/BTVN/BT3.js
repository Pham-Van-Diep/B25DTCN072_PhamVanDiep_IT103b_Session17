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

// Tạo ID mới (dùng max id hiện tại + 1)
function getNextId() {
  if (todos.length === 0) return 1;
  return Math.max(...todos.map((t) => t.id)) + 1;
}

// Thêm công việc mới
function addNewTask() {
  const text = newTaskInput.value.trim();

  if (text === "") {
    newTaskInput.focus();
    return;
  }

  const newTodo = {
    id: getNextId(),
    task: text,
    done: false,
  };

  todos.push(newTodo);
  localStorage.setItem("myTodos", JSON.stringify(todos));

  newTaskInput.value = "";
  renderTodos();
  newTaskInput.focus();
}

// Xử lý nút Thêm
addBtn.addEventListener("click", addNewTask);

// Xử lý nhấn Enter trong input
newTaskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addNewTask();
  }
});

// Render danh sách
function renderTodos() {
  todoListEl.innerHTML = "";

  todos.forEach((todo) => {
    const item = document.createElement("div");
    item.className = "item";
    if (todo.done) item.classList.add("done");

    item.innerHTML = `
      <div class="checkbox">${todo.done ? "✓" : ""}</div>
      <span class="task-text">${todo.task}</span>
    `;

    item.addEventListener("click", () => {
      todo.done = !todo.done;
      renderTodos();
      localStorage.setItem("myTodos", JSON.stringify(todos));
    });

    todoListEl.appendChild(item);
  });
}

// Render lần đầu
renderTodos();
