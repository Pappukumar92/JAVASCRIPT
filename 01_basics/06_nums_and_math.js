const score = 400

// console.log(score); //400
// console.log(typeof score); //number

const balance = new Number(100)

// console.log(balance); //100

// console.log(balance.toString().length); //3
// console.log(balance.toFixed(2)); //100.00
// console.log(balance.toFixed(0)); //100
// console.log(balance.toFixed(1)); //100.0

const otherNumber = 23.8966

// console.log(otherNumber.toPrecision(2)); //24
// console.log(otherNumber.toPrecision(3)); //23.9
// console.log(otherNumber.toPrecision(4)); //23.90

const othernumber = 123.8966

// console.log(othernumber.toPrecision(2)); //120
// console.log(othernumber.toPrecision(3)); //123
// console.log(othernumber.toPrecision(4)); //123.9
// console.log(othernumber.toPrecision(5)); //123.90

const hundreds = 1000000

// console.log(hundreds.toLocaleString("en-IN")); //10,00,000


//+++++++++++++++++MATHS++++++++++++++++

// console.log(Math); //Math object
// console.log(Math.abs(-4)); //4
// console.log(Math.abs("4")); //4
// console.log(Math.round(4.6)); //5
// console.log(Math.ceil(4.2)); //5
// console.log(Math.floor(4.9)); //4
// console.log(Math.sqrt(16)); //4
// console.log(Math.pow(2, 3)); //8
// console.log(Math.max(2, 3, 4, 5)); //5
// console.log(Math.min(2, 3, 4, 5)); //2

console.log(Math.random()); //0.123456789
//maths.random() => 0 to 1

console.log((Math.random() * 10)+1); //1 to 10
console.log(Math.floor(Math.random() * 10)+1); //1 to 10

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min); //10 to 20




