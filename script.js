const API = "http://localhost:3000/tasks";

async function getTasks() {

    const res = await fetch(API);

    const tasks = await res.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <div>
                <button onclick="toggleTask('${task._id}')">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>

                <button onclick="editTask('${task._id}','${task.text}')">
                    Edit
                </button>

                <button onclick="deleteTask('${task._id}')">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

async function addTask() {

    const input = document.getElementById("taskInput");

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            text:input.value
        })
    });

    input.value="";

    getTasks();
}

async function toggleTask(id){

    await fetch(`${API}/${id}`,{
        method:"PUT"
    });

    getTasks();
}

async function deleteTask(id){

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    getTasks();
}

async function editTask(id,currentText){

    const newText = prompt(
        "Edit Task",
        currentText
    );

    if(!newText) return;

    await fetch(`${API}/${id}`,{
        method:"PATCH",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            text:newText
        })
    });

    getTasks();
}

getTasks();