const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addBtn.addEventListener("click", addTask);

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.done ? 'completed' : ''}">
        ${task.text}
      </span>

      <div class="actions">
        <span onclick="toggleTask(event, ${index})">✔</span>
<span onclick="deleteTask(event, ${index})">🗑</span>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    done: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(e, index) {
  e.stopPropagation();
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

function deleteTask(e, index) {
  e.stopPropagation();
  tasks.splice(index, 1);
  renderTasks();
}

renderTasks();