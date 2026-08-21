//demo data
let tasks = [
    {
        id: 1,
        title: "Design the dashboard layout",
        description: "create the main dashboard UI",
        priority: "high",
        completed: false,
        createdAt: "18 Aug, 7:11 pm"
    },

    {
        id: 2,
        title: "Create MySQL Database",
        description: "create the main dashboard UICreate database and task table",
        priority: "medium",
        completed: false,
        createdAt: "18 Aug, 8:32 pm"
    },

    {
        id: 3,
        title: "Create REST API",
        description: "Build GET and POST APIs",
        priority: "low",
        completed: true,
        createdAt: "18 Aug, 9:10 am"
    }
]
console.log("task is: ", tasks.length);




//get reference elements
const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskDescription = document.getElementById("task-description");
const taskPriority = document.getElementById("task-priority");

const totalCount = document.getElementById("total-count");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");

const taskList = document.getElementById("task-list");

const allTab = document.getElementById("filter-btn-all");
const pendingTab = document.getElementById("filter-btn-pending");
const completedTab = document.getElementById("filter-btn-completed");

const emptyState = document.getElementById("empty-state");
const emptyTitle = document.getElementById("empty-title");
const emptyText = document.getElementById("empty-text");

// const content = emptyState.querySelector(".empty-state").innerText
// console.log(content);

// task list render section
let currentFilter = "All";
function renderTask() {
    taskList.innerHTML = '';

    let filteredTasks = tasks;
    console.log("filteredTask: ", filteredTasks);

    if(currentFilter === "Pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(currentFilter === "Completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if(filteredTasks.length === 0) {
        
        if(tasks.length === 0) {
            emptyTitle.innerHTML = "No tasks yet";
            emptyText.innerHTML = "Add your first task to get started.";
            console.log("all")
        }
        else if(currentFilter === "Pending") {
            emptyTitle.innerHTML = "No pending tasks";
            emptyText.innerHTML = "You don't have any pending tasks.";
            console.log("Pending");
        }
        else if (currentFilter === "Completed") {
            emptyTitle.innerHTML = "No Completed tasks";
            emptyText.innerHTML = "You haven't completed any tasks yet.";
            console.log("Completed");
        }
        
        emptyState.style.display = "flex";
        return;
    }

    emptyState.style.display = "none";

    filteredTasks.forEach(task => {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item" + (task.completed ? " completed" : "");

        taskItem.innerHTML = `
            <div class="task-info">
                <input 
                    type="checkbox" 
                    class="task-checkbox"
                    data-id=${task.id}
                    ${task.completed? "checked": ""}
                >
                <div class="ms-2">
                    <span class="task-title">${task.title}</span>
                    <p class="task-description">${task.description}</p>
                    <p class="task-meta">${task.createdAt}</p>
                </div>
            </div>
            
            <div class="task-buttons">
                <div class="task-priority priority-${task.priority}">${task.priority}</div>
                <div class="icon-btn-div">
                    <button class="icon-btn complete-btn" data-id="${task.id}"><i class="fa-solid fa-check" style="color: #6b7280; font-size: 0.925rem;"></i></button>
                    <button class="icon-btn delete-btn" data-id="${task.id}"><i class="fa-solid fa-trash" style="color: #6b7280; font-size: 0.85rem;"></i></button>
                </div>
            </div>
        `;
        taskList.appendChild(taskItem);
    })
}

// statistics section
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    totalCount.textContent = total;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
}

// Current date and time
function dateAndTime() {
    const options = {
        weekDay: 'short',
        year: '2-digit',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: 'true'
    }

    return new Date().toLocaleDateString(undefined, options)
}


// add new task
// let nextId = tasks[tasks.length-1].id;
// console.log(nextId);

console.log(Date.now());

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();
    const priority = taskPriority.value;
    const createdAt = dateAndTime();

    if(title === "") {
        alert("Please enter a task title");
        return;
    }

    nextId++;
    const newTask = {
        id: nextId,
        title: title,
        description: description,
        priority: priority,
        completed: false,
        createdAt: createdAt
    }
    console.log(newTask);
    tasks.push(newTask);

    renderUI();
    
    taskForm.reset();
})

//complete and delete task
taskList.addEventListener("click", (event) => {
    const completeButton = event.target.closest(".complete-btn");
    const deleteButton = event.target.closest(".delete-btn");

    //complete
    if(completeButton) {
        // console.log(completeButton);
        if(!completeButton) {
            return;
        }

        const id = Number(completeButton.dataset.id);
        // console.log("id: ", id)

        const task = tasks.find(task => task.id === id);

        if(task) {
            task.completed = true;
        }
        // console.log(task.completed);
        
        renderUI();
    }

    //delete
    if(deleteButton) {
        if(!deleteButton) return;

        const id = Number(deleteButton.dataset.id);

        tasks = tasks.filter(task => task.id !== id); //store all task expect one id==id

        renderUI();
    }
    
});

// make the checkout work
taskList.addEventListener("change", (event) => {

    if(!event.target.classList.contains("task-checkbox")) {
        return;
    }

    const id = Number(event.target.dataset.id);

    const task = tasks.find(task => task.id === id);

    if(task) {
        task.completed = event.target.checked;
    }
    // console.log("completed: ", task.completed);
    renderUI();
})

// Add active button styling
const filterButtons = document.querySelectorAll(".filter-btn");

function setActiveFilter(button) {
    filterButtons.forEach(btn => {
        btn.classList.remove("active");
    })

    button.classList.add("active");
}

// make tablist work {All, pending, completed}


allTab.addEventListener("click", () => {
    currentFilter = "All";
    setActiveFilter(allTab);
    renderTask();
})

pendingTab.addEventListener("click", () => {
    currentFilter = "Pending";
    setActiveFilter(pendingTab);
    renderTask();
})

completedTab.addEventListener("click", () => {
    currentFilter = "Completed";
    setActiveFilter(completedTab);
    renderTask();
})

// updating whenever the data changes
function renderUI() {
    renderTask();
    updateStats();
}

renderUI();

