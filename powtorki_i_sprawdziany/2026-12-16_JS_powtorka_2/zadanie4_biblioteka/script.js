// Twoje rozwiazanie

adres = document.querySelector("#adres")
powtorka = document.querySelector("#powtorka")
zapisz = document.querySelector("#zapisz")

blad = document.querySelector("#blad")
wynik = document.querySelector("#wynik")

zapisz.addEventListener("click", function(e) {
    e.preventDefault()
    e_adres = adres.value.trim()
    e_powtorka = powtorka.value.trim()
    t_wynik = ""
    t_blad = ""
    if(e_adres != "" && e_powtorka != "") {
        if(e_adres == e_powtorka) {
            t_wynik = "Zapisano adres: " + e_adres + "."
        } else {
            t_blad = "Adresy e-mal różnią się."
        }
    } else {
        t_blad = "Podaj adres e-mail."
    }
    blad.textContent = t_blad
    wynik.textContent = t_wynik
})