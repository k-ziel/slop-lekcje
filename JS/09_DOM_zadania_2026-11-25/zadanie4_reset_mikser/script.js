// Twoje rozwiazanie

mikser = document.querySelector("#mikser")
btnNeon = document.querySelector("#btnNeon")
btnObram = document.querySelector("#btnObram")
btnFabryka = document.querySelector("#btnFabryka")

btnNeon.addEventListener("click", function() {
    mikser.style.color = "#00eaff"
})

btnObram.addEventListener("click", function() {
    mikser.style.border = "10px solid black"
})

btnFabryka.addEventListener("click", function() {
    mikser.style.color = ""
    mikser.style.border = ""
})