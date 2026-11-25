// Twoje rozwiazanie

wskaznik = document.querySelector("#wskaznik")
suwakPoziom = document.querySelector("#suwakPoziom")
poziomTekst = document.querySelector("#poziomTekst")

suwakPoziom.addEventListener("input", function() {
    poziomTekst.textContent = suwakPoziom.value + "%"
    wskaznik.style.width = suwakPoziom.value + "%"
})