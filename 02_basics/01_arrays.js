//////////////////// ARRAY ///////////////


const myArr = [0,1,2,3,4,5]
// console.log(myArr[1]);

const myHeros = ["thor", "spiderman", "ironman"]
// console.log(myHeros[1]);

const myArr2 = new Array(1,2,3,4,5)
// console.log(myArr2[1]);


// ARRAY METHODS

// myArr.push(6) //add element at the end
// myArr.push(7) //add element at the end
// console.log(myArr); // [0, 1, 2, 3, 4, 5, 6, 7]


// myArr.unshift(9) //add element at the beginning
// console.log(myArr); // [1, 2, 3, 4, 5, 6, 7]

//  myArr.shift() //remove element from the beginning
// console.log(myArr); // [2, 3, 4, 5, 6, 7]

// myArr.pop() //remove element from the end
// console.log(myArr); // [2, 3, 4, 5, 6]

// console.log(myArr.includes(9)); //false
// array kai andr 9 include hai ya nahi ye check karta hai hai include menthod.
// agr array mai wo elemant exist nahi karti hai to -1 return  karaga 


// console.log(myArr.indexOf(9)); //-1
// console.log(myArr.indexOf(3));


// const newArr = myArr.join()


// console.log(myArr);
// console.log(newArr); //convert it into string


//SLICE, SPLICE

console.log("A", myArr);

const myn1 = myArr.slice(1, 3); // slice(start, end) => end is not included
console.log(myn1); // [1, 2]

console.log("B", myArr); // [0, 1, 2, 3, 4, 5]

const myn2 = myArr.splice(1, 3); // splice(start, deleteCount)
console.log("C", myArr); // [0, 4, 5]
console.log(myn2); // [1, 2, 3]

