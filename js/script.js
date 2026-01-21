const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");
const deleteAll = document.getElementById("deleteAll");

let todos = [];

addBtn.addEventListener("click", addTodo);
filter.addEventListener("change", renderTodo);
deleteAll.addEventListener("click", () => {
  todos = [];
  renderTodo();
});

function addTodo() {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please fill in task and date!");
    return;
  }

  todos.push({
    task,
    date,
    completed: false,
  });

  todoInput.value = "";
  dateInput.value = "";
  renderTodo();
}

function renderTodo() {
  todoList.innerHTML = "";

  let filteredTodos = todos;
  if (filter.value === "active") {
    filteredTodos = todos.filter((t) => !t.completed);
  } else if (filter.value === "completed") {
    filteredTodos = todos.filter((t) => t.completed);
  }

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No tasks found</td></tr>`;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>
                <span class="status ${todo.completed ? "completed" : "active"}">
                    ${todo.completed ? "Completed" : "Active"}
                </span>
            </td>
            <td>
                <button class="delete" onclick="toggleStatus(${index})">✓</button>
                <button class="delete" onclick="deleteTodo(${index})">✕</button>
            </td>
        `;

    todoList.appendChild(row);
  });
}

function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  renderTodo();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodo();
}
