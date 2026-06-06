let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>

      <div class="actions">
        <button class="complete-btn" onclick="toggleTask(${index})">
          ${task.completed ? "Undo" : "Done"}
        </button>

        <button onclick="editTask(${index})">
          Edit
        </button>

        <button class="delete-btn" onclick="deleteTask(${index})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById("taskInput");

  if(input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    completed: false
  });

  saveTasks();
  renderTasks();

  input.value = "";
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const updatedTask = prompt("Edit your task:", tasks[index].text);

  if (updatedTask !== null && updatedTask.trim() !== "") {
    tasks[index].text = updatedTask;
    saveTasks();
    renderTasks();
  }
}

renderTasks();