// Array of task objects
let tasks = [];
let nextId = 1;

// Run after page loads
document.addEventListener("DOMContentLoaded", () => {
  const taskForm = document.getElementById("taskForm");

  taskForm.addEventListener("submit", handleAddTask);

  // Initial empty render
  renderTasks();
});

// Add a new task from the form
function handleAddTask(event) {
  event.preventDefault();

  const nameInput = document.getElementById("taskName");
  const prioritySelect = document.getElementById("priority");
  const importantCheckbox = document.getElementById("isImportant");
  const completedCheckbox = document.getElementById("isCompleted");

  const name = nameInput.value.trim();
  const priority = prioritySelect.value;
  const isImportant = importantCheckbox.checked;
  const isCompleted = completedCheckbox.checked;

  // Prevent empty task
  if (name === "") {
    alert("Please enter a task name.");
    return;
  }

  const newTask = {
    id: nextId++,
    name: name,
    priority: priority,
    isImportant: isImportant,
    isCompleted: isCompleted,
    date: new Date().toISOString()
  };

  tasks.push(newTask);

  console.log("Task added:");
  console.log(JSON.stringify(tasks));

  renderTasks();

  // Reset form
  event.target.reset();
  prioritySelect.value = "Medium";
}

// Render all tasks into #taskmanager using innerHTML
function renderTasks() {
  const container = document.getElementById("taskmanager");

  if (tasks.length === 0) {
    container.innerHTML = "<p>No tasks yet. Add a task above.</p>";
    return;
  }

  let html = "";

  tasks.forEach((task) => {
    const dateString = new Date(task.date).toLocaleString();

    // choose priority class
    let priorityClass = "";
    if (task.priority === "High") priorityClass = "priority-high";
    else if (task.priority === "Medium") priorityClass = "priority-medium";
    else priorityClass = "priority-low";

    html += `
      <div class="task" id="task-${task.id}">
        <div class="task-header">
          <span class="task-name" id="task-name-${task.id}">
            ${task.name}
          </span>
          <span class="task-priority ${priorityClass}">
            ${task.priority} Priority
          </span>
        </div>
        <div class="task-meta">
          Added: ${dateString}
        </div>
        <div class="task-actions">
          <button class="btn-toggle-complete" onclick="toggleTaskCompleted(${task.id})">
            ${task.isCompleted ? "Mark as Not Done" : "Mark as Completed"}
          </button>
          <button class="btn-toggle-important" onclick="toggleTaskImportant(${task.id})">
            ${task.isImportant ? "Unmark Important" : "Mark Important"}
          </button>
          <button class="btn-delete" onclick="deleteTask(${task.id})">
            Delete
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Apply conditional styling using JS .style property
  tasks.forEach((task) => {
    const taskDiv = document.getElementById(`task-${task.id}`);
    const nameSpan = document.getElementById(`task-name-${task.id}`);

    if (!taskDiv || !nameSpan) return;

    // Important tasks in red
    if (task.isImportant) {
      taskDiv.style.borderColor = "red";
      nameSpan.style.color = "red";
    } else {
      taskDiv.style.borderColor = "#ddd";
      nameSpan.style.color = "#222";
    }

    // Completed tasks with strikethrough
    if (task.isCompleted) {
      nameSpan.style.textDecoration = "line-through";
      nameSpan.style.opacity = "0.7";
    } else {
      nameSpan.style.textDecoration = "none";
      nameSpan.style.opacity = "1";
    }
  });
}

// Toggle completion status
function toggleTaskCompleted(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.isCompleted = !task.isCompleted;

  console.log("Task updated (completion toggled):");
  console.log(JSON.stringify(tasks));

  renderTasks();
}

// Toggle importance status
function toggleTaskImportant(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.isImportant = !task.isImportant;

  console.log("Task updated (importance toggled):");
  console.log(JSON.stringify(tasks));

  renderTasks();
}

// Delete a task
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);

  console.log("Task deleted:");
  console.log(JSON.stringify(tasks));

  renderTasks();
}
