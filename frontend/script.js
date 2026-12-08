//demo data
let tasks = []
// console.log("task is: ", tasks.length);

//GET tasks from database
async function getTasks() {
    try {
        const response = await fetch("http://localhost:5000/api/tasks");

        if(!response.ok) {
            throw new Error(`Failed to fetch tasks: ${response.status}`);
        }
        const data = await response.json();
        tasks = data.map(task => ({
            id: task.task_id,
            title: task.title,
            description: task.description,
            completed: task.status === "Completed",
            createdAt: dateAndTime(task.created_at),
            priority: task.priority
        }))
        console.log(tasks);
        renderUI();
    } catch(err) {
        console.error("Error fetching data: ", err);
    }
    
};
getTasks();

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
function dateAndTime(createdAt) {
    const date = new Date(createdAt);
    const options = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: 'true'
    })

    const formattedDate = options.format(date)
    return formattedDate;
}
// console.log(dateAndTime('2026-08-12T03:32:38.000Z'));


// add new task using POST method
// let nextId = tasks[tasks.length-1].id;

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();
    const priority = taskPriority.value;
    // const createdAt = dateAndTime();
    console.log(`title: ${escapeHtml(title)}, description: ${description}`);

    if(title === "") {
        alert("Please enter a task title");
        return;
    }
    
    // const newTask = {
    //     title: escapeHtml(title),
    //     description: escapeHtml(description),
    //     priority: priority,
    // }
    // console.log(newTask.title);
    try {
        const response = await fetch("http://localhost:5000/api/tasks", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title,
                description,
                priority
            })
        });

        const result = await response.json();

        if(!response.ok) {
            throw new Error(result.msg || "Failed to create task");
        }

        console.log(result);

        await getTasks();
    
        taskForm.reset();
        
    } catch(err) {
        console.log("Adding task error: ", err);
        alert(err.message || "Unable to create task");
    }

    // console.log(newTask);
    // tasks.push(newTask);
})

//Update and delete task
taskList.addEventListener("click", async (event) => {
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
        event.preventDefault();
        const updateSection = saveBtn.closest(".update-section");
        const id = Number(updateSection.dataset.id);
        const titleInput = updateSection.querySelector(".task-input-title-js");
        const descriptionInput = updateSection.querySelector(".task-input-description-js");
        const newInput = titleInput.value.trim();
        const newDescription = descriptionInput.value.trim();

        /*const task = tasks.find(task => task.id == id);

        if(!task) return;

        task.title = newInput
        task.description = escapeHtml(newDescription);*/

        //code for PATCH method
        let title = newInput;
        let description = newDescription;
        
        try {
            const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title, description })
            })

            const result = await response.json();
            if(!response.ok) {
                throw new Error(result.msg || "Failed to update task");
            }

            console.log(result);

            await getTasks();

        } catch(err) {
            console.log("Updating task error ", err);
            alert(err.msg || "Unable to update task");
        }

        // renderUI();
        // return;
    }

    //delete
    if(deleteButton) {
        event.preventDefault();
        const id = Number(deleteButton.dataset.id);

        /*tasks = tasks.filter(task => task.id !== id); //store all task expect one id==id
        renderUI();*/

        try {
            const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
                method: 'DELETE'
            })

            const result = await response.json();
            if(!response.ok) {
                throw new Error(result.msg || "Failed to delete task");
            }
            console.log(result.msg);
            await getTasks();

        } catch(err) {
            console.log("Deleting task error ", err);
            alert(err.msg || "Unable to delete task");
        }
    }
    
});

//toggle checkbox completed or not
taskList.addEventListener("change", async (event) => {
    const checkBox = event.target.closest(".task-checkbox");

    if(!checkBox) return;

    const id = Number(checkBox.dataset.id);
    // console.log("id: ", id)

    //toggle the checkbox
    // task.completed = checkBox.checked; //return ture or false

    const status = checkBox.checked? "Completed" : "Pending";

    try {
        const response = await fetch(`http://localhost:5000/api/tasks/${id}`, 
        {
            method: 'PATCH',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({status})
        });

        const result = await response.json();
        if(!response.ok) {
            throw new Error(result.msg || "Failed to update status");
        }

        await getTasks();
    } catch(err) {
        console.log("Updating status error: ", err);
        alert(err.msg || "Unable to update status");

        checkBox.checkBox = !checkBox.checked;
    }
    
    
});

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


