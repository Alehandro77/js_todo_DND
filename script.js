document.getElementById('taskCreate').addEventListener('click', (event) => {
    event.preventDefault();
    const title = document.getElementById('taskTitle').value;

    if (title === '') {
        document.getElementById('message').textContent = 'Введите задачу!';
        return;
    }

    const newTask = document.createElement('div');
    newTask.className = 'task';
    newTask.textContent = title;
    makeToDND(newTask);

    document.getElementById('todo-container').appendChild(newTask);

    document.getElementById('taskTitle').value = '';
    document.getElementById('message').textContent = '';
    
    updateCount();
});

function updateCount() {
    const todoCount = [...document.querySelectorAll('#todo-container .task')]
        .filter(task => task.style.display !== 'none').length;
    const progressCount = [...document.querySelectorAll('#progress-container .task')]
        .filter(task => task.style.display !== 'none').length;
    const reviewCount = [...document.querySelectorAll('#review-container .task')]
        .filter(task => task.style.display !== 'none').length;
    const doneCount = [...document.querySelectorAll('#done-container .task')]
        .filter(task => task.style.display !== 'none').length;

    document.getElementById('todo-counter').textContent = `${todoCount} задач`;
    document.getElementById('progress-counter').textContent = `${progressCount} задач`;
    document.getElementById('review-counter').textContent = `${reviewCount} задач`;
    document.getElementById('done-counter').textContent = `${doneCount} задач`;

    const totalCount = todoCount + progressCount + reviewCount + doneCount;
    return totalCount;
}

function makeToDND(task) {

    if (!task.id) {
        task.id = 'task-' + Date.now() + '-' + Math.random();
    }

    task.setAttribute('draggable', 'true');

    task.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        task.classList.add('dragging');
    });

    task.addEventListener('dragend', (e) => {
        task.classList.remove('dragging');
    });
}

document.querySelectorAll('.task-container').forEach(container => {
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    container.addEventListener('dragenter', (e) => {
        container.classList.add('drag-over');
    });

    container.addEventListener('dragleave', (e) => {
        container.classList.remove('drag-over');
    }); 

    container.addEventListener('drop', (e) => {
        e.preventDefault();
        container.classList.remove('drag-over');
        
        const taskId = e.dataTransfer.getData('text/plain');        
        const draggedTask = document.getElementById(taskId);
        
        if (draggedTask) {
            container.appendChild(draggedTask);
            updateCount();
        }
    });
});

document.getElementById('filter').addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();

    const searchTask = [...document.querySelectorAll('.task')]
        .filter(task => task.textContent.toLowerCase().includes(text)).length;

    if (searchTask === 0) {

        document.querySelectorAll('.task').forEach(task => {
            task.style.display = 'block';
        });

        updateCount();

        if (text === '') {
            document.getElementById('message').textContent = '';
            return;
        }
        document.getElementById('message').textContent = 'Ничего не найдено!';
        return;
    }
    
    document.querySelectorAll('.task').forEach(task => {
        task.style.display = task.textContent.toLowerCase().includes(text) ? 'block' : 'none';
    });

    const count = updateCount();

    if (text === '') {
        document.getElementById('message').textContent = '';
    } else {
        document.getElementById('message').textContent = `Найдено ${count} задач`;
    }
});