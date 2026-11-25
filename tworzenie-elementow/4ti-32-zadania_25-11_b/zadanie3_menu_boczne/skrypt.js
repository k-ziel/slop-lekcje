// Twoje rozwiazanie

btnOpen = document.querySelector("#btnOpen")
sideMenu = document.querySelector("#sideMenu")
btnClose = document.querySelector("#btnClose")
overlay = document.querySelector("#overlay")



btnOpen.addEventListener("click", function() {
    sideMenu.classList.add("open")
    overlay.classList.add("open")
})

btnClose.addEventListener("click", function() {
    sideMenu.classList.remove("open")
    overlay.classList.remove("open")
})