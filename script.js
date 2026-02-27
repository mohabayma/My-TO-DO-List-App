let taskInput = document.getElementById('task-input');
let addbtn = document.getElementById('add-task-btn');
let taskText = taskInput.value.trim();
let noTasksMsg = document.querySelector('.no-tasks-message');
let tasksCount = document.querySelector('.tasks-count span');
let tasksCompletedCount = document.querySelector('.tasks-completed span');
let textContent = document.querySelector('.task-content');
let completeAllBtn = document.getElementById('complete-all-btn');
let removeAllBtn = document.getElementById('remove-all-btn');
window.onload = function() {
    taskInput.focus();
    loadTasks();
};    
addbtn.addEventListener('click', () => {
    addTask(taskInput.value.trim());
    updateCounts();
    saveTasks();
});

completeAllBtn.addEventListener('click', () => {
    completeAllTasks();
});

removeAllBtn.addEventListener('click', () => {
    removeAllTasks();
});
textContent.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        // remove task
        e.target.parentElement.remove();
        updateCounts();
        saveTasks();
        if (document.querySelectorAll('.task-item').length === 0) {
            noTasksMsg.style.cssText = 'display: block; text-align: center;';
        }
    }
    // checkbox change (delegation) - update counts when toggled
    if (e.target.matches('input[type="checkbox"]')) {
        const container = e.target.closest('.task-item');
        if (container) {
            container.classList.toggle('completed', e.target.checked);
        }
        updateCounts();
        saveTasks();
    }
});
// create task element
function addTask(taskText) {
    if (taskText === '') {
        Swal.fire('Warning!', 'Please enter a task!', 'warning');
    } else if (taskExists(taskText)) {
        Swal.fire('Duplicate Task!', 'This task already exists!', 'info');
    } else {
        const taskEl = renderTask({ text: taskText, completed: false });
        document.querySelector('.task-content').appendChild(taskEl);
        // optional: remove the helper class after animation completes
        taskEl.addEventListener('animationend', () => {
            taskEl.classList.remove('task-new');
        });
        taskInput.value = '';
        taskInput.focus();
        noTasksMsg.style.display = 'none';
    }
}

// check if task already exists
function taskExists(text) {
    const tasks = document.querySelectorAll('.task-text');
    for (let task of tasks) {
        if (task.textContent.toLowerCase() === text.toLowerCase()) {
            return true;
        }
    }
    return false;
}
//update total and completed task counts
function updateCounts() {
    let totalTasks = document.querySelectorAll('.task-item').length;
    let completedTasks = document.querySelectorAll('.task-item input[type="checkbox"]:checked').length;
    tasksCount.textContent = totalTasks;
    tasksCompletedCount.textContent = completedTasks;
}
// save current tasks to localStorage
function saveTasks() {
    const items = [];
    document.querySelectorAll('.task-item').forEach(el => {
        const text = el.querySelector('.task-text').textContent;
        const completed = el.querySelector('input[type="checkbox"]').checked;
        items.push({ text, completed });
    });
    localStorage.setItem('todoItems', JSON.stringify(items));
}
// render a task element from data
function renderTask(item) {
    const taskEl = document.createElement('div');
    taskEl.className = 'task-item task-new';
    taskEl.innerHTML = `<input type="checkbox" ${item.completed ? 'checked' : ''}><div class="task-text">${item.text}</div>
        <button class="delete-btn">×</button>`;
    if (item.completed) {
        taskEl.classList.add('completed');
    }
    return taskEl;
}
// load tasks from storage and display
function loadTasks() {
    const saved = localStorage.getItem('todoItems');
    if (!saved) return;
    const items = JSON.parse(saved);
    items.forEach(it => {
        const el = renderTask(it);
        document.querySelector('.task-content').appendChild(el);
    });
    if (items.length) {
        noTasksMsg.style.cssText = 'display: none;';
    }
    updateCounts();
}

// mark all tasks as completed
function completeAllTasks() {
    if (document.querySelectorAll('.task-item').length === 0) {
        Swal.fire('Oops','No tasks to complete!','warning');
        return;
    }
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = true;
        const container = checkbox.closest('.task-item');
        if (container) {
            container.classList.add('completed');
        }
    });
    updateCounts();
    saveTasks();
}

// remove all tasks
function removeAllTasks() {
    if (document.querySelectorAll('.task-item').length === 0) {
        Swal.fire('Oops','No tasks to remove!','warning');
        return;
    }
    if (confirm('Are you sure you want to remove all tasks?')) {
        document.querySelectorAll('.task-item').forEach(el => {
            el.remove();
        });
        noTasksMsg.style.cssText = 'display: block; text-align: center;';
        updateCounts();
        saveTasks();
    }
}

