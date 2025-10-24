//primitive data types

//7 types : string, number, boolean, null, undefined, symbol, bigint

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null //no value assigned
let userEmail; //undefined => no value assigned

const id = Symbol("123") //unique value and not changeable
const anotherId = Symbol("123") //unique value and not changeable
// console.log(id === anotherId); //false

const bigInt = 1234567890123456789012345678901234567890n //bigint
// console.log(bigInt); //1234567890123456789012345678901234567890n

//reference data types(non-primitive data types)

//object, array, function

const heros = ["thor", "spiderman", "ironman"];

let myObj = {
    name : "pappu",
    age : 13,
}

const myFunction = function() {
    // console.log("hello world")
} //function expression


// console.log(typeof myFunction); //function
// console.log(typeof myObj); //object
// console.log(typeof heros); //object
// console.log(typeof null); //object
// console.log(typeof undefined); //undefined
// console.log(typeof 3); //number
// console.log(typeof "pappu"); //string
// console.log(typeof 3n); //bigint
// console.log(typeof true); //boolean
// console.log(typeof Symbol("123")); //symbol
// console.log(typeof 3.14); //number



//++++++++++++++++++++++++++++++

// stack memory vs heap memory

//stack(primitive),heap(non-primitive)

let myyoutubeChannel = "pappu"

let anothername = myyoutubeChannel
anothername = "pappu2"

console.log(myyoutubeChannel); //pappu
console.log(anothername); //pappu2

let userone = {
    email: "user@gmail.com",
    upi: "user@ybl"
}

let usertwo = userone

usertwo.email ="pappu@gmail.com"

console.log(userone.email); 
console.log(usertwo.email);

/*usertwo does NOT create a new object.
It just copies the reference (memory address) of userone.
So both userone and usertwo are pointing to the same object in memory!

In JavaScript, objects are stored in memory by reference, not by value.
userone does not directly store the object; instead, it stores a reference (address in memory) pointing to the object
*/
