import { com } from "./comments.js";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const newNumbers = numbers.filter(item => item >= 5)
console.log(newNumbers);

const strings = ["Три богатыря", "Гарри Поттер", "Человек-паук", "Железный человек"]
console.log(strings.includes("Три богатыря"));

function reverseArray(array) {
  return array.reverse()
}
console.log(reverseArray(numbers));
console.log(reverseArray(strings));


console.log(com.filter(item => item.email.includes(".com")));

console.log(com.map(item => {
  const obj = { ...item }
  if (item.id >= 5) {
    obj.postId = 2
  } else {
    obj.postId = 1
  }
  return obj
}));

console.log(com.map(item => ({
  id: item.id,
  name: item.name
})));

console.log(com.map(item => ({
  ...item, isInvalid:item.body.length>180
})));


console.log(com.reduce((acc, item)=>{
  acc.push(item.email)
  return acc
}, []));
const array=com.map(item=>item.email);
console.log(array);
console.log(array.join(" "));