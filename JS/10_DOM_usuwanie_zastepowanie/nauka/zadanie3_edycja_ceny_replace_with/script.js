// Zadanie 3: Dynamiczna edycja stawki lokalu za pomocą element.replaceWith()

// 1. Pobierz referencje do elementów DOM
const btnEdytujCene = document.getElementById('btn-edytuj-cene');
const btnZatwierdzCene = document.getElementById('btn-zatwierdz-cene');
const komunikatCeny = document.getElementById('komunikat-ceny');

cenaElement = document.getElementById('cena-lokalu');


let poleEdycji = null;

// 2. Obsłuż kliknięcie w przycisk "Edytuj stawkę"
btnEdytujCene.addEventListener('click', () => {
  cenaLokalu = parseInt(document.querySelector("#cena-lokalu").textContent)
  poleEdycji = document.createElement("input")
  poleEdycji.type = "number"
  poleEdycji.classList.add("pole-ceny")
  poleEdycji.value = cenaLokalu
  cenaElement.replaceWith(poleEdycji)
  btnEdytujCene.style.display = 'none'
  btnZatwierdzCene.style.display = 'inline-block'
  // TODO: Pobierz bieżący element #cena-lokalu
  // TODO: Odczytaj wartość liczbową (parseInt) z tekstu
  // TODO: Utwórz element input (type="number", class="pole-ceny")
  // TODO: Zastąp element ceny nowo utworzonym polem za pomocą replaceWith()
  // TODO: Ukryj btnEdytujCene i pokaż btnZatwierdzCene
});

// 3. Obsłuż kliknięcie w przycisk "Zatwierdź nową cenę"
btnZatwierdzCene.addEventListener('click', () => {
  span = document.createElement('span')
  span.id = "cena-lokalu"
  span.classList.add("wartosc-ceny")
  span.textContent = parseInt(poleEdycji.value) + " PLN netto"
  poleEdycji.replaceWith(span)
  poleEdycji = null
  btnZatwierdzCene.style.display = 'none'
  btnEdytujCene.style.display = 'inline-block'

  komunikatCeny.textContent = "Stawka ofertowa lokalu została pomyślnie zaktualizowana w cenniku"
  // TODO: Pobierz wartość z poleEdycji i przekonwertuj na liczbę
  // TODO: Utwórz nowy element span (id="cena-lokalu", textContent="... PLN netto")
  // TODO: Zastąp poleEdycji nowym spanem za pomocą replaceWith()
  // TODO: Ukryj btnZatwierdzCene i pokaż btnEdytujCene
  // TODO: Wyświetl komunikat sukcesu w polu komunikatCeny
});
