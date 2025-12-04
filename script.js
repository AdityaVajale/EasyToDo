let addBtn=document.getElementById("addbutton");
let taskInput=document.getElementById("taskinput");
let taskList=document.getElementById("taskList");


// Load tasks when page starts
loadTasks();

addBtn.addEventListener("click",function(){
    let TaskText=taskInput.value.trim();
    if(TaskText===""){
        alert("please enter the task");
        return;
    }

    addTaskToUI(TaskText);  // Add to UI
    saveTask(TaskText);     // Save to localStorage
     taskInput.value = "";
});
 function addTaskToUI(TaskText){
let li=document.createElement("li");
    li.innerHTML=`
    <span class="task">${TaskText}</span>
    <button class="deleteBtn">X</button>
    `;

    li.querySelector(".task").addEventListener("click",function(){
        this.classList.toggle("completed")
    });
    li.querySelector(".deleteBtn").addEventListener("click",function(){
        li.remove();
        deleteTask(TaskText);
    });
    taskList.append(li);
 }

 function saveTask(TaskText){
let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
tasks.push(TaskText);
localStorage.setItem("tasks",JSON.stringify(tasks));
 }
    
// -------------------------------
// Load tasks at page startup
// -------------------------------
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => {
        addTaskToUI(task);
    });
}

// -------------------------------
// Delete task from localStorage
// -------------------------------
function deleteTask(TaskText) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(t => t !== TaskText);

    localStorage.setItem("tasks", JSON.stringify(tasks));
}