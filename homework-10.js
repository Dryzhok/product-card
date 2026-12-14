import { productCard } from "./products.js";

function getCountCards() {
  const count = prompt("Сколько карточек отобразить? От 1 до 5")
  if (count >= 1 && count <= 5) {
    return +count
  } else {
    return 0
  }
}

function render(cards) {
  document.querySelector(".card-list").innerHTML = cards.map(item => `
    <li class="card-list__item">
      <img src="images/${item.image}.jpg" alt="${item.name}">
      <span class="item__category">для нормальной кожи</span>
      <h2 class="item__title">${item.name}</h2>
      <p class="item__paragraph">${item.description}</p>
      <span class="item__text">Состав:</span>
      <ul class="item__list">
      ${item.compound.map(item => `<li>${item}</li>`).join("")}
      </ul>
      <div>
        <b class="item__price">Цена</b>
        <span class="item__price-tag">${item.price} &#8381</span>
      </div>
    </li>`)
}
render(productCard.slice(0, getCountCards()))

const array = productCard.reduce((acc, item) => {
  const obj = { [item.name]: item.description }
  acc.push(obj)
  return acc
}, [])
console.log(array);