const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const todoList = document.querySelector('#todo-list');
const taskCount = document.querySelector('#task-count');
const clearCompletedBtn = document.querySelector('#clear-completed');

let tasks = JSON.parse(localStorage.getItem('focus-planner-tasks')) || [];

function saveTasks() {
    localStorage.setItem('focus-planner-tasks', JSON.stringify(tasks));
}

function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function updateTaskCount() {
    const remainingTasks = tasks.filter(task => !task.completed).length;
    taskCount.textContent = remainingTasks === 1
        ? '1 task remaining'
        : `${remainingTasks} tasks remaining`;
}

function renderTasks() {
    if (tasks.length === 0) {
        todoList.innerHTML = `
            <div class="empty-state">
                <p>Your list is clear.</p>
                <p>Add a task to get started.</p>
            </div>
        `;
        updateTaskCount();
        return;
    }

    todoList.innerHTML = tasks.map((task, index) => `
        <article class="todo-item ${task.completed ? 'is-completed' : ''}" data-index="${index}">
            <button class="check-btn" type="button" aria-label="Mark task as complete">
                <i class="fas fa-check"></i>
            </button>
            <span class="todo-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" type="button" aria-label="Delete task">
                <i class="fas fa-trash-alt"></i>
            </button>
        </article>
    `).join('');

    updateTaskCount();
}

function addTask() {
    const inputValue = input.value.trim();

    if (inputValue.length === 0) {
        input.focus();
        return;
    }

    tasks.unshift({
        id: Date.now(),
        text: inputValue,
        completed: false
    });

    saveTasks();
    renderTasks();
    input.value = '';
    input.focus();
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

form.addEventListener('submit', (event) => {
    event.preventDefault();
    addTask();
});

todoList.addEventListener('click', (event) => {
    const item = event.target.closest('.todo-item');
    if (!item) return;

    const index = Number(item.dataset.index);

    if (event.target.closest('.delete-btn')) {
        deleteTask(index);
    } else {
        toggleTask(index);
    }
});

clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

renderTasks();