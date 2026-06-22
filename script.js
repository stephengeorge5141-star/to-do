let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

let filter = "all";

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function addTask(){

    const input =
    document.getElementById("taskInput");

    const text =
    input.value.trim();

    if(text === "")
        return;

    tasks.push({

        text:text,

        completed:false

    });

    input.value="";

    saveTasks();

    renderTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    renderTasks();
}

function editTask(index){

    const newText =
    prompt(
        "Edit Task",
        tasks[index].text
    );

    if(newText){

        tasks[index].text =
        newText;

        saveTasks();

        renderTasks();
    }
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    renderTasks();
}

function setFilter(type){

    filter = type;

    renderTasks();
}

function renderTasks(){

    const list =
    document.getElementById("taskList");

    list.innerHTML="";

    tasks.forEach((task,index)=>{

        if(
            filter==="active"
            && task.completed
        )
        return;

        if(
            filter==="completed"
            && !task.completed
        )
        return;

        const li =
        document.createElement("li");

        li.innerHTML=`

        <span
        class="${
            task.completed
            ? "completed"
            : ""
        }">

        ${task.text}

        </span>

        <div class="actions">

        <button
        onclick="toggleTask(${index})">

        ✓

        </button>

        <button
        onclick="editTask(${index})">

        Edit

        </button>

        <button
        onclick="deleteTask(${index})">

        Delete

        </button>

        </div>

        `;

        list.appendChild(li);
    });
}

renderTasks();