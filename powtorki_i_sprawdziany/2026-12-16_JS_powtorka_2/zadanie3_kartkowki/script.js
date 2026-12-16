// Twoje rozwiazanie

k1 = document.querySelector("#k1")
k2 = document.querySelector("#k2")
k3 = document.querySelector("#k3")

oblicz = document.querySelector('#oblicz')

wynik = document.querySelector('#wynik')

function CzyZakres(ocena) {
    if(Number(ocena) >= 1 && Number(ocena) <= 6) {
        return true
    } else {
        return false
    }
}

oblicz.addEventListener("click", function() {
    wynik.classList.remove("slabo")
    if(CzyZakres(k1.value) && CzyZakres(k2.value) && CzyZakres(k3.value)) {
        srednia = (Number(k1.value) + Number(k2.value) + Number(k3.value)) / 3
        if(srednia < 2) {
            wynik.classList.add("slabo")
        }
        wynik.textContent = "Średnia: " + Number(srednia).toFixed(2)
    } else {
        wynik.textContent = "Uzupełnij trzy oceny."
    }
})