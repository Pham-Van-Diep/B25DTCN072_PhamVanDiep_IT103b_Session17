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

// Lấy hoặc khởi tạo todos
let todos = JSON.parse(localStorage.getItem("myTodos"));

if (!todos || !Array.isArray(todos)) {
  todos = initialTodos;
  localStorage.setItem("myTodos", JSON.stringify(todos));
}

//render danh sách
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
      // Toggle trạng thái
      todo.done = !todo.done;

      // Render lại
      renderTodos();

      // Lưu vào localStorage
      localStorage.setItem("myTodos", JSON.stringify(todos));
    });

    todoListEl.appendChild(item);
  });
}

// Render lần đầu
renderTodos();
