let addBtn=document.getElementById("addbutton");
let taskInput=document.getElementById("taskinput");
let taskList=document.getElementById("taskList");


let totalCount=document.getElementById("totalCount");
let completedCount=document.getElementById("completedCount");
let pendingCount=document.getElementById("pendingCount");

// Load tasks when page starts
loadTasks();
//update the number of counts
updateCounts();

addBtn.addEventListener("click",function(){
    let TaskText=taskInput.value.trim();
    if(TaskText===""){
        alert("please enter the task");
        return;
    }

let timeString=new Date().toLocaleString();

let taskObj={
    text:TaskText,
    completed:false,
    time:timeString
};
    addTaskToUI(taskObj);  // Add to UI
    saveTask(taskObj);     // Save to localStorage
    
    taskInput.value = "";
    updateCounts();

});
 function addTaskToUI(taskObj){
let li=document.createElement("li");
    li.innerHTML=`
    <span class="task ${taskObj.completed ?"completed":""}">${taskObj.text}</span>
    <span class="time">${taskObj.time}</span>
    <button class="deleteBtn">X</button>
    `;

     let taskSpan = li.querySelector(".task");
     
    // Toggle completed state
    taskSpan.addEventListener("click",function(){
        this.classList.toggle("completed");

        
        taskObj.completed = this.classList.contains("completed");
        updateTaskStatus(taskObj);

         updateCounts();

    });

    //DELETE TASK
    li.querySelector(".deleteBtn").addEventListener("click",function(){
        li.remove();
        deleteTask(taskObj.text);
           updateCounts();
    });
    taskList.append(li);
}
// ---------------------------------------------
// Save task in localStorage
// ---------------------------------------------
 function saveTask(taskObj){
let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
tasks.push(taskObj);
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
function deleteTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(t => t.text !== text);

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// ---------------------------------------------
// Update completed status in storage
// ---------------------------------------------
function updateTaskStatus(taskObj) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.map(t => {
        if (t.text === taskObj.text) {
            t.completed = taskObj.completed;
        }
        return t;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}


 
// ---------------------------------------------
// Update total, completed, pending counts
// ---------------------------------------------
function updateCounts() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;
    let pending = total - completed;

    totalCount.textContent = "Total: " + total;
    completedCount.textContent = "Completed: " + completed;
    pendingCount.textContent = "Pending: " + pending;
}