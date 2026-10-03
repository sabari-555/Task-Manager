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
        description: "create the main dashboard UI Create database and task table",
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
// console.log("task is: ", tasks.length);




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
    // console.log("filteredTask: ", filteredTasks);

    if(currentFilter === "Pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(currentFilter === "Completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if(filteredTasks.length === 0) {
        
        if(tasks.length === 0) {
            emptyTitle.textContent = "No tasks yet";
            emptyText.textContent = "Add your first task to get started.";
            // console.log("all")
        }
        else if(currentFilter === "Pending") {
            emptyTitle.textContent = "No pending tasks";
            emptyText.textContent = "You don't have any pending tasks.";
            // console.log("Pending");
        }
        else if (currentFilter === "Completed") {
            emptyTitle.textContent = "No Completed tasks";
            emptyText.textContent = "You haven't completed any tasks yet.";
            // console.log("Completed");
        }
        
        emptyState.style.display = "flex";
        return;
    }

    emptyState.style.display = "none";

    filteredTasks.forEach(task => {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item" + (task.completed ? " completed" : "");
        // taskItem.dataset.id = `${task.id}`;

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
            
            <div class="task-buttons" style="display: flex;">
                <div class="task-priority priority-${task.priority}">${task.priority}</div>
                <div class="icon-btn-div">
                    <button type="button" class="icon-btn update-btn" data-id="${task.id}"><i class="fa-solid fa-pencil" style="font-size: 0.85rem;"></i></button>
                    <button type="button" class="icon-btn delete-btn" data-id="${task.id}"><i class="fa-solid fa-trash" style="font-size: 0.85rem;"></i></button>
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

// Escape user text so it renders safely as text, not HTML.
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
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
let nextId = tasks[tasks.length-1].id;
// console.log(nextId);

// console.log(Date.now());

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
        title: escapeHtml(title),
        description: description,
        priority: priority,
        completed: false,
        createdAt: createdAt
    }
    // console.log(newTask);
    tasks.push(newTask);

    renderUI();
    
    taskForm.reset();
})

//complete and delete task
taskList.addEventListener("click", (event) => {
    // event.preventDefault
    const updateButton = event.target.closest(".update-btn");
    const deleteButton = event.target.closest(".delete-btn");
    const taskItems = event.target.closest(".task-item");

    //update
    if(updateButton) {
        const id = Number(updateButton.dataset.id);
        console.log("update id: ", id);

        const task = tasks.find(task => task.id == id);
        // console.log(task.title);

        if(!task) return;

        const taskInfo = taskItems.querySelector(".task-info");
        const taskBtn = taskItems.querySelector(".task-buttons");
        
        console.log(taskInfo);
        console.log(taskBtn);
        taskInfo.style.display = "none";
        taskBtn.style.display = "none";
        

        taskItems.insertAdjacentHTML("beforeend", `<div class="update-section p-3" data-id=${id} style="display: block";>
                                    <form class="d-flex flex-column gap-2">
                                        <div>
                                            <input type="text" class="task-input-title task-input-title-js" placeholder="Update title" value="${task.title}" autocomplete="off">
                                        </div>
                                        <div>
                                            <textarea name="description" rows="4" cols="50" class="task-input-description task-input-description-js" placeholder="Update description" autocomplete="off">${task.description}</textarea>
                                        </div>
                                        <div>
                                            <button type="button" class="save-btn">Save</button>
                                            <button type="button" class="cancel-btn">Cancel</button>
                                        </div>
                                    </form>
                                </div>`);
        
        return;
    }

    const cancelBtn = event.target.closest(".cancel-btn");
    if(cancelBtn) {
        const updateSection = cancelBtn.closest(".update-section");
        updateSection.remove();
        taskItems.querySelector(".task-info").style.display = "";
        taskItems.querySelector(".task-buttons").style.display = "";
        return;
    }

    const saveBtn = event.target.closest(".save-btn");
    // console.log("save btn: ", saveBtn);
    if(saveBtn) {
        const updateSection = saveBtn.closest(".update-section");
        const id = Number(updateSection.dataset.id);
        const titleInput = updateSection.querySelector(".task-input-title-js");
        const descriptionInput = updateSection.querySelector(".task-input-description-js");
        const newInput = titleInput.value.trim();
        const newDescription = descriptionInput.value.trim();

        const task = tasks.find(task => task.id == id);

        if(!task) return;

        task.title = newInput
        task.description = escapeHtml(newDescription);

        renderUI();
        return;
    }

    //delete
    if(deleteButton) {
        if(!deleteButton) return;

        const id = Number(deleteButton.dataset.id);

        tasks = tasks.filter(task => task.id !== id); //store all task expect one id==id

        renderUI();
    }
    
});

//toggle checkbox completed or not
taskList.addEventListener("change", (event) => {
    const checkBox = event.target.closest(".task-checkbox");

    if(!checkBox) return;

    const id = Number(checkBox.dataset.id);
    // console.log("id: ", id)

    const task = tasks.find(task => task.id === id);
    if(!task) return;

    // if(task) {
    //     if(task.completed == false) {
    //         task.completed = true;
    //     } else {
    //         task.completed = false;
    //     }
    // }

    //toggle the checkbox
    task.completed = checkBox.checked; //return ture or false
    
    renderUI();
});

// make the checkout work
/*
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
})*/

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

