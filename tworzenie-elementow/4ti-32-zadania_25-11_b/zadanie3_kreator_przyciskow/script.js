// Twoje rozwiazanie

labelInput = document.querySelector("#labelInput")
createBtn = document.querySelector("#createBtn")
container = document.querySelector("#container")

createBtn.addEventListener("click", function() {
    if(labelInput.value.trim() != "") {
        button = document.createElement('button')
        button.textContent = labelInput.value
        button.style.margin = "5px"
        container.appendChild(button)
    }
})