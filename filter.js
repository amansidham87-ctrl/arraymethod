
//filter ()
const words = ['apple', 'banana', 'kiwi', 'orange'];

const longWords = words.filter(word => word.length > 5);

console.log(longWords); 




const fruits = ["apple", "banana", "cherry", "date"];

const result = fruits.find(fruit => fruit.startsWith("c"));

console.log(result); // "cherry"
