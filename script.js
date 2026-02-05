
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dateTimeInput = document.getElementById("dateTimeInput");
    const taskList = document.getElementById("taskList");

    if (taskInput.value === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.innerHTML = `<strong>${taskInput.value}</strong><br>
                          <small>${dateTimeInput.value}</small>`;

    const buttonDiv = document.createElement("div");
    buttonDiv.className = "task-buttons";

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.onclick = () => taskText.classList.toggle("completed");

    const editBtn = document.createElement("button");
    editBtn.innerText = "✏";
    editBtn.onclick = () => {
        const newTask = prompt("Edit task:", taskInput.value);
        if (newTask) taskText.innerHTML = `<strong>${newTask}</strong>`;
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "🗑";
    deleteBtn.onclick = () => li.remove();

    buttonDiv.append(completeBtn, editBtn, deleteBtn);
    li.append(taskText, buttonDiv);
    taskList.appendChild(li);

    taskInput.value = "";
    dateTimeInput.value = "";
}
