const name = "Sakshi"
const repocount = 50

// console.log(name + repocount +"value");

console.log(`Hello my name is ${name} and my repo count is ${repocount}`); //template literals

const gameName = new String('sakshihccom')

// console.log(gameName[0])    //s
// console.log(gameName.__proto__) //String {constructor: ƒ}

console.log(gameName.length); //12
console.log(gameName.charAt(0)); //s


console.log(gameName.toUpperCase()); //SAKSHIHCCOM
console.log(gameName.toLowerCase()); //sakshihccom

// console.log(gameName.indexOf('h')); //4
// console.log(gameName.lastIndexOf('h')); //8

const newString = gameName.substring(0,4)
console.log(newString); //saks

console.log(gameName.slice(0,4)); //saks
console.log(gameName.slice(-4)); //ccom
console.log(gameName.slice(0,-4)); //sakshi
console.log(gameName.slice(4,0)); //empty string
console.log(gameName.slice(4,-4)); //hcc
console.log(gameName.slice(-4,-1)); //ccco
console.log(gameName.slice(-1,-4)); //empty string


const newStringOne = "   hitesh  "
console.log(newStringOne);
console.log(newStringOne.trim());

//trim() method :::: The .trim() method removes whitespace from both start and end of a string.It does not affect spaces in the middle.

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))   //false
console.log(url.includes('hitesh'))   //true


const paveName = new String('sakshi_hc_com')
console.log(paveName.split('_'));

/*
The split() method is used to divide a string into an array of substrings based on a separator you provide.
*/