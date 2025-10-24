const marvel_heros =["thor", "spiderman", "ironman"];
const dc_heros = ["batman", "superman", "wonderwoman"];

// marvel_heros.push(dc_heros)

// console.log(marvel_heros); // [ 'thor', 'spiderman', 'ironman', [ 'batman', 'superman', 'wonderwoman' ] ]
// console.log(marvel_heros[3][1]); // [ 'batman', 'superman', 'wonderwoman' ]

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros); // [ 'thor', 'spiderman', 'ironman' ]

//SPREAD OPERATOR
const all_new_heros = [...marvel_heros, ...dc_heros]

// console.log(all_new_heros); // [ 'thor', 'spiderman', 'ironman', 'batman', 'superman', 'wonderwoman' ]


const another_Array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array = another_Array.flat(Infinity)
console.log(real_another_array); // [  1, 2, 3, 4, 5, 6, 7, 6, 7, 4, 5 ]


console.log(Array.isArray("Hitesh")); // false
console.log(Array.from("hitesh")); // [ 'h', 'i', 't', 'e', 's', 'h' ]
console.log(Array.from({name:"hitesh"}))   //interesting 
//empty array lega with []


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)); // [ 100, 200, 300 ]