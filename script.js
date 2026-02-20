onload=function(){
    list = JSON.parse(localStorage.getItem("list")) || [];
    renderTasks();
}

let list = [];
let tasks = document.getElementById("tasks");
let newTesk = document.getElementById("newTesk");
let form = document.getElementById("taskForm");
let editForm = document.getElementById("editForm");



addTask.onclick = function () {
    newTesk.style.visibility = "visible"
    
}
form.onsubmit = function(e){
    let now = new Date();
    e.preventDefault();
    let taskName = form.taskName.value;
    let date = form.date.value;
    let TaskDATE=new Date(date)
    if(taskName === "" || date === ""){
        alert("Please enter valid data");
        return;
    }
    if(TaskDATE.getTime() <= Date.now()){
        alert("please enter valid date")
        return
    }
    let task = { "Task Name": taskName, "Task Date": date };
    if(list.find(t => t["Task Name"] === taskName && t["Task Date"] === date)){
        alert("Task already added");
        return;
    }
    list.push(task);
    localStorage.setItem("list",JSON.stringify(list))
    
    newTesk.style.visibility = "hidden";
    form.reset();

    renderTasks();
}

function renderTasks(){
    list = JSON.parse(localStorage.getItem("list")) || [];

    if(list.length === 0){
        tasks.innerHTML = `
        <tr>
            <td colspan="5" style="text-align:center; color:brown;">
                No Tasks Added
            </td>
        </tr>`;
        newTesk.style.visibility = "hidden";
        return;
    }   

    let tableContent = `
    <tr>
        <th>Num</th>
        <th>Task Name</th>
        <th>Date</th>
        <th>Edit</th>
        <th>Delete</th>
    </tr>`;

    list.forEach((task, i) => {

        let formattedDate = new Date(task["Task Date"]).toLocaleString("en-GB", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

        tableContent += `
        <tr>
            <td>${i+1}</td>
            <td>${task["Task Name"]}</td>
            <td>${formattedDate}</td>
            <td><button onclick='editTask(${i})'>
                <i class="fa-solid fa-pen-to-square"></i>
            </button></td>
            <td><button onclick='deleteTask(${i})'>
                <i class="fa-solid fa-trash-can"></i>
            </button></td>
        </tr>`;
    });

    tasks.innerHTML = tableContent;
}

function editTask(i){
    list = JSON.parse(localStorage.getItem("list")) || [];
    newTesk.style.visibility = "hidden";
    editForm.style.visibility = "visible";
    editForm.taskName.value = list[i]["Task Name"];
    editForm.taskDate.value = list[i]["Task Date"];

    editForm.onsubmit = function(e){
        e.preventDefault();
        list[i]["Task Name"] = editForm.taskName.value;
        list[i]["Task Date"] = editForm.taskDate.value;
        localStorage.setItem("list", JSON.stringify(list));
        renderTasks();
        editForm.style.visibility = "hidden";
         editForm.reset();
    }
    
}

function deleteTask(i){
    list = JSON.parse(localStorage.getItem("list")) || [];
    list.splice(i, 1);
    localStorage.setItem("list", JSON.stringify(list));
    renderTasks();
}
