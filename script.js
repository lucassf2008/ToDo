let tasks = [];

function loadTasks() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    
    if (text === '') {
        alert('Digite uma tarefa!');
        return;
    }
    
    tasks.push({
        id: Date.now(),
        text: text
    });
    
    saveTasks();
    renderTasks();
    input.value = '';
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function clearAllTasks() {
    if (tasks.length === 0) return;
    tasks = [];
    saveTasks();
    renderTasks();
}

function updateCounter() {
    document.getElementById('taskCount').textContent = `${tasks.length} tarefa(s)`;
}

function renderTasks() {
    const list = document.getElementById('taskList');
    
    if (tasks.length === 0) {
        list.innerHTML = '<li class="empty-message">Nenhuma tarefa cadastrada</li>';
        updateCounter();
        return;
    }
    
    let html = '';
    for (let i = 0; i < tasks.length; i++) {
        html += `
            <li>
                <span>${tasks[i].text}</span>
                <button class="delete-btn" onclick="deleteTask(${tasks[i].id})">Remover</button>
            </li>
        `;
    }
    
    list.innerHTML = html;
    updateCounter();
}

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
    
    document.getElementById('addBtn').addEventListener('click', addTask);
    document.getElementById('clearAllBtn').addEventListener('click', clearAllTasks);
    
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});