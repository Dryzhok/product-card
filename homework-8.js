const portfolio = { name: "Артур", surname: "Мухаметханов", age: 15, country: "Россия", republic: "Татарстан", city: "Альметьевск" }
const infoCar = { model: "Porsche 911", brand: "Porsche", year: 2018, color: "red", transmission: "automatic" }
infoCar.owner = portfolio
console.log(infoCar);

function checkSpeed(car) {
  if (car.maxSpeed === undefined) {
    car.maxSpeed = 300;
  }
}
checkSpeed(infoCar)
console.log(infoCar);

function getValue(obj, key) {
  console.log(obj[key]);
}
getValue(infoCar, "model")

const products = ["помидоры", "капуста", "огурец", "молоко", "яйца"]
console.log(products);

const books = [
  { name: "Три богатыря", author: "Васнецов", year: "2004", color: "green", genre: "comedy" },
  { name: "Гарри Поттер", author: "J.K. Rowling", year: "2001", color: "orange", genre: "fantasy" },
  { name: "Смешарики", author: "Прохоров", year: "2004", color: "blue", genre: "comedy" }]

books.push({ name: "1984", author: "Джордж Оруэлл", year: "1949", color: "black", genre: "roman" })
console.log(books);


const marvel = [
  { name: "Железный человек", hero: "Тони Старк", year: "2008", color: "красный", genre: "фантастика" },
  { name: "Тор", hero: "Тор Одинсон", year: "2011", color: "синий", genre: "fantasy" },
  { name: "Человек-паук", hero: "Питер Паркер", year: "2002", color: "красный", genre: "приключения" }
];
console.log(marvel);

const newArray = [...books, ...marvel]
console.log(newArray);


function setRare(array) {
  const newArray3 = array.map(item => ({
    ...item,
    isRare: item.year < 2000
  }))
  return newArray3
}
const newArray3 = setRare(newArray)
console.log(newArray3);