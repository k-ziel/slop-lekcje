// Twoje rozwiazanie

taskInput = document.querySelector("#taskInput")
addBtn = document.querySelector("#addBtn")
taskList = document.querySelector("#taskList")

addBtn.addEventListener("click", function() {
    if(taskInput.value.trim() != "") {
        li = document.createElement('li')
        li.classList.add('task')
        li.textContent = taskInput.value
        taskList.appendChild(li)
    }
})