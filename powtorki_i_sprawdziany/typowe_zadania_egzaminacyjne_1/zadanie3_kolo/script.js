// Twoje rozwiazanie

zgoda = document.querySelector("#zgoda")
telefon = document.querySelector("#telefon")
imie = document.querySelector("#imie")

wyslij = document.querySelector("#wyslij")

blad = document.querySelector("#blad")
wynik = document.querySelector("#wynik")


wyslij.addEventListener("click", function(e){
    e.preventDefault()
    blady = ""
    if((imie.value).trim() == "") {
        blady += "Podaj imię i nazwisko.\n"
    }
    imie2 = (imie.value).trim()
    if((telefon.value).trim().length != 9) {
        blady += "Telefon musi mieć 9 cyfr.\n"
    }
    if(isNaN(Number(telefon.value))) {
        blady += "Nr telefonu składa się tylko z cyfr.\n"
    }
    nrtelefonu = (telefon.value).trim()
    if(zgoda.checked == false) {
        blady += "Zaznacz zgodę."
    }
    wynik.innerText = ""
    if(blady == "") {
        wynik.innerText = `Zgłoszenie przyjęte ${imie2}, ${nrtelefonu}`
    }
    blad.innerText = blady


})