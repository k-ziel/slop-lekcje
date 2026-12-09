// Twoje rozwiazanie

kwota = document.querySelector("#kwota")
raty = document.querySelector("#raty")
podziel = document.querySelector("#podziel")

wynik = document.querySelector("#wynik")

podziel.addEventListener("click", function() {
    if(kwota.value != "" && raty.value != "") {
        if(raty.value <= 12 && raty.value >= 2 && kwota.value >= 1) {
            rata = (Number(kwota.value) / Number(raty.value)).toFixed(2)
            ostatnia_rata = (Number(kwota.value) - (rata * (Number(raty.value) - 1))).toFixed(2)
            wynik.innerText = `Rata: ${rata} zł. Ostatnia rata: ${ostatnia_rata} zł.`
        } else {
            wynik.innerText = "Uzupełnij kwotę i liczbę rat."
        }
    } else {
        wynik.innerText = "Uzupełnij kwotę i liczbę rat."
    }
})
