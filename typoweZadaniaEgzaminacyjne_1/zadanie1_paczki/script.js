// Twoje rozwiazanie


wynik = document.querySelector("#wynik")
przycisk = document.querySelector("#porownaj")

sztukiA = document.querySelector("#sztukiA")
sztukiB = document.querySelector("#sztukiB")

rozmiarA = document.querySelector("#rozmiarA")
rozmiarB = document.querySelector("#rozmiarB")

ubezpieczenieA = document.querySelector("#ubezpieczenieA")
ubezpieczenieB = document.querySelector("#ubezpieczenieB")

przycisk.addEventListener("click", function() {

    if(sztukiA.value == "" || sztukiB.value == "" || rozmiarA.value == "" || rozmiarB.value == "") {
        wynik.innerText = "Uzupełnij obie paczki."
    } else {
        cenaA = (Number(rozmiarA.value) * Number(sztukiA.value))
        if(ubezpieczenieA.checked == true) {
            cenaA += Number(ubezpieczenieA.value) 
        }
     
        cenaB = (Number(rozmiarB.value) * Number(sztukiB.value))
        if(ubezpieczenieB.checked == true) {
            cenaB += Number(ubezpieczenieB.value) 
        }
        
        if(cenaA == cenaB) {
            wynik.innerText = `Obie paczki kosztują tyle samo: ${cenaA} zł.`
        } else {
            if(cenaA < cenaB) {
                roznica = cenaB - cenaA
                wynik.innerText = `Tańsza jest paczka A. Różnica: ${roznica} zł.`
            } else {
                roznica = cenaA - cenaB
                wynik.innerText = `Tańsza jest paczka B. Różnica: ${roznica} zł.`
            }
        }

    }

})
