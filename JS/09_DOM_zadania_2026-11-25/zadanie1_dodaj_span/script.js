// Twoje rozwiazanie

addBtn = document.querySelector('#addBtn')
container = document.querySelector('#container')

addBtn.addEventListener("click", function() {
    span = document.createElement('span')
    span.style.fontWeight = "bold"
    span.textContent = "OK "
    
    container.appendChild(span)
})