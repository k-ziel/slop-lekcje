// Twoje rozwiazanie

herbata = document.querySelector('#herbata')
sok = document.querySelector("#sok")
ciasto = document.querySelector("#ciasto")
kanapka = document.querySelector("#kanapka")

oblicz = document.querySelector("#oblicz")

blad_e = document.querySelector("#blad")
wynik_e = document.querySelector("#wynik")


oblicz.addEventListener("click", function() {
    cena = Number(0)
    max_cena = Number(0)
    if(herbata.checked) {
        cena += Number(herbata.value)
        if(!max_cena.value) {
            max_cena = herbata
        }
        if(max_cena.value < herbata.value) {
            max_cena = herbata
        }
    }
    if(sok.checked) {
        cena += Number(sok.value)
        if(!max_cena.value) {
            max_cena = sok
        }
        if(max_cena.value < sok.value) {
            max_cena = sok
        }
    }
    if(ciasto.checked) {
        cena += Number(ciasto.value)
        if(!max_cena.value) {
            max_cena = ciasto
        }
        if(max_cena.value < ciasto.value) {
            max_cena = ciasto
        }
    }
    if(kanapka.checked) {
        cena += Number(kanapka.value)
        if(!max_cena.value) {
            max_cena = kanapka
        }
        if(max_cena.value < kanapka.value) {
            max_cena = kanapka
        }
    }
    if(cena == 0) {
        blad = "Wybierz co najmniej jeden dodatek."
        wynik = ''
    } else {
        wynik = "Suma: " + cena +"zł. Najdroższy dodatek: " + String(max_cena.id).charAt(0).toUpperCase() + String(max_cena.id).slice(1) + "."
        blad = ''
    }
    wynik_e.textContent = wynik
    blad_e.textContent = blad

})