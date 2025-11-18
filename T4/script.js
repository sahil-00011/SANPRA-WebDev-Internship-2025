// Get the list element from the DOM
const taskList = document.getElementById('taskList');
const taskInput = document.getElementById('taskInput');

// --- LOCAL STORAGE FUNCTIONS ---

// 1. Get tasks from Local Storage
function getTasks() {
    // Check if 'tasks' exists in localStorage, if not, return an empty array
    const tasks = localStorage.getItem('tasks');
    // localStorage stores strings, so we must parse it back into a JavaScript object (array)
    return tasks ? JSON.parse(tasks) : [];
}

// 2. Save tasks to Local Storage
function saveTasks(tasks) {
    // LocalStorage only stores strings, so we must stringify the JavaScript object (array)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// --- RENDERING & DISPLAY ---

// Function to render the entire list based on the array from Local Storage
function renderTasks() {
    // Clear the current list content
    taskList.innerHTML = '';
    const tasks = getTasks();

    tasks.forEach((task, index) => {
        // Create the list item element
        const listItem = document.createElement('li');
        listItem.textContent = task.text;

        // Add the 'completed' class if the task is complete
        if (task.completed) {
            listItem.classList.add('completed');
        }

        // --- Action Buttons ---

        // 1. Complete Button
        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
        completeBtn.classList.add('complete-btn');
        completeBtn.onclick = () => toggleComplete(index);

        // 2. Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.onclick = () => deleteTask(index);

        // Append buttons to a container for better layout (optional)
        const btnContainer = document.createElement('div');
        btnContainer.append(completeBtn, deleteBtn);

        // Append the button container to the list item
        listItem.append(btnContainer);

        // Append the list item to the main list
        taskList.appendChild(listItem);
    });
}

// --- CRUD OPERATIONS (Create, Read, Update, Delete) ---

// Create: Add a new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === '') {
        alert('Please enter a task!');
        return;
    }

    const tasks = getTasks();
    // Add the new task object: {text: '...', completed: false}
    tasks.push({ text: text, completed: false });
    
    // Save the updated array and refresh the display
    saveTasks(tasks);
    renderTasks();
    
    // Clear the input field
    taskInput.value = '';
}

// Update: Toggle the completion status of a task
function toggleComplete(index) {
    const tasks = getTasks();
    // Invert the 'completed' status at the given index
    tasks[index].completed = !tasks[index].completed;
    
    // Save the updated array and refresh the display
    saveTasks(tasks);
    renderTasks();
}

// Delete: Remove a task
function deleteTask(index) {
    const tasks = getTasks();
    // Remove the element at the given index
    tasks.splice(index, 1);
    
    // Save the updated array and refresh the display
    saveTasks(tasks);
    renderTasks();
}

// --- INITIALIZATION ---

// Load tasks from Local Storage when the page first loads
window.onload = renderTasks;

// Optional: Allow pressing 'Enter' to add a task
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});