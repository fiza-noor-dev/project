// Add a task
function addTask() {
    var task = document.getElementById("taskInput").value;
    if (task === "") {
        alert("Please enter a task!");
        return;
    }
    // displayy a tasks
     var li = document.createElement("li");
    li.textContent = task + " ";
    document.getElementById("taskList").appendChild(li);
    // create a dlete button
    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function () {
        li.remove();
    };
    li.appendChild(deleteBtn);
    // clear input feild
    document.getElementById("taskInput").value = "";
}


 

