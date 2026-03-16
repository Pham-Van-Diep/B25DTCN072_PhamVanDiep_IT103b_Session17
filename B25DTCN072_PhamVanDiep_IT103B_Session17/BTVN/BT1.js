const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa", done: false },
];

const todoListEl = document.getElementById("todoList");
const noteEl = document.getElementById("note");

function renderTodos(todos) {
  todoListEl.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const taskText = document.createElement("span");
    taskText.textContent = todo.task;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = todo.done ? "Đã xong" : "Chưa làm";

    li.appendChild(taskText);
    li.appendChild(status);
    todoListEl.appendChild(li);
  });
}

window.addEventListener("load", () => {
  let todos = [];

  const savedTodos = localStorage.getItem("myTodos");

  if (savedTodos) {
    todos = JSON.parse(savedTodos);
    noteEl.textContent = "Đã tải danh sách từ localStorage";
  } else {
    todos = [...initialTodos];
    localStorage.setItem("myTodos", JSON.stringify(todos));

    noteEl.textContent =
      "Đã lưu vào localStorage lần đầu tiên • Refresh trang để kiểm tra";
  }

  renderTodos(todos);
});
