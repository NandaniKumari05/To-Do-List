const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || []; // localStorage se data lo
let currentFilter = 'all';

// Page load hote hi tasks dikhao
document.addEventListener('DOMContentLoaded', renderTasks);

// 1. CREATE - Naya task add karna
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if(taskText === '') return;

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };
  tasks.push(newTask);
  saveAndRender();
  taskInput.value = '';
}

// 2. UPDATE + DELETE - Event Delegation
taskList.addEventListener('click', (e) => {
  const taskId = Number(e.target.closest('.task').dataset.id);

  // Delete button
  if(e.target.classList.contains('delete-btn')) {
    tasks = tasks.filter(task => task.id !== taskId);
  }
  
  // Task pe click = Complete/Incomplete
  if(e.target.tagName === 'SPAN') {
    tasks = tasks.map(task => 
      task.id === taskId ? {...task, completed: !task.completed} : task
    );
  }
  saveAndRender();
});

// 3. FILTER - All, Active, Completed
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// 4. RENDER - DOM me tasks dikhana
function renderTasks() {
  let filteredTasks = tasks;
  if(currentFilter === 'active') filteredTasks = tasks.filter(t => !t.completed);
  if(currentFilter === 'completed') filteredTasks = tasks.filter(t => t.completed);

  taskList.innerHTML = '';
  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.classList.add('task');
    if(task.completed) li.classList.add('completed');
    li.dataset.id = task.id;
    li.innerHTML = `
      <span>${task.text}</span>
      <button class="delete-btn">X</button>
    `;
    taskList.appendChild(li);
  });
}

// 5. localStorage me SAVE karna
function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}