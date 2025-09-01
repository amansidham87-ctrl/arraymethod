
//map() method 
const colors = ["red", "green", "blue"];

const labeled = colors.map((color, index) => `${index + 1}. ${color}`);

console.log(labeled);
