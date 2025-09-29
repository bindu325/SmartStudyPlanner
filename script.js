// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Elements
const taskTitle = document.getElementById("task-title");
const taskDate = document.getElementById("task-date");
const taskTime = document.getElementById("task-time");
const taskDesc = document.getElementById("task-desc");
const addTaskBtn = document.getElementById("add-task");
const tasksList = document.getElementById("tasks");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

// Save tasks to local storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  updateProgress();
}

// Add Task
addTaskBtn.addEventListener("click", () => {
  if (taskTitle.value.trim() === "") return alert("Please enter task title!");

  const newTask = {
    id: Date.now(),
    title: taskTitle.value,
    date: taskDate.value,
    time: taskTime.value,
    desc: taskDesc.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  // Clear fields
  taskTitle.value = "";
  taskDate.value = "";
  taskTime.value = "";
  taskDesc.value = "";
});

// Render tasks
function renderTasks() {
  tasksList.innerHTML = "";
  tasks.forEach(task => {
    let li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <div>
        <strong>${task.title}</strong> <br>
        <small>${task.date} ${task.time}</small> <br>
        <em>${task.desc}</em>
      </div>
      <div>
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;
    tasksList.appendChild(li);

    // Reminder notification
    if (task.date && task.time && !task.completed) {
      let taskDateTime = new Date(`${task.date}T${task.time}`);
      let now = new Date();
      if (taskDateTime > now) {
        setTimeout(() => {
          alert(`Reminder: ${task.title}`);
        }, taskDateTime - now);
      }
    }
  });
  updateProgress();
}

// Toggle task completion
function toggleTask(id) {
  tasks = tasks.map(task => 
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// Update progress bar
function updateProgress() {
  let total = tasks.length;
  let completed = tasks.filter(t => t.completed).length;
  let percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  progressFill.style.width = percent + "%";
  progressText.textContent = `${percent}% Completed`;
}

// Initial Render
renderTasks();
