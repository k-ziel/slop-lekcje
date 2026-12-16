// Twoje rozwiazanie

model_e = document.querySelector("#model")
dni_e = document.querySelector("#dni")
kaucja_e = document.querySelector('#kaucja')
oblicz_e = document.querySelector("#oblicz")

wynik_e = document.querySelector("#wynik")



oblicz_e.addEventListener("click", function() {
    if(model_e.value && Number(dni_e.value) == parseInt(Number(dni_e.value)) && Number(dni_e.value >= 1)) {
        cena = model_e.value * dni_e.value
        if(dni_e.value >= 4) {
            cena = cena * 0.9
        }
        if(kaucja_e.checked) {
            cena += 20
        }
        tekst = "Do zapłaty: " + Math.round(cena) + " zł."
    } else {
        tekst = "Uzupełnij dane."
    }
    wynik_e.innerText = tekst
})

