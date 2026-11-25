// Twoje rozwiazanie

ageInput = document.querySelector("#ageInput")
msgBox = document.querySelector("#msgBox")

ageInput.addEventListener("blur", function() {
    msgBox.classList.remove("error")
    msgBox.classList.remove("warning")
    msgBox.classList.remove("success")
    if(isNaN(Number(ageInput.value)) || ageInput.value == '') {
        msgBox.classList.add("error")
        msgBox.textContent = "Błędne dane"
    } else {
        wiek = Number(ageInput.value)
        if(wiek < 18) {
            msgBox.classList.add("warning")
            msgBox.textContent = "Wymagana zgoda rodzica"
        } else {
            msgBox.classList.add("success")
            msgBox.textContent = "Wiek zweryfikowany"
        }
    }
})