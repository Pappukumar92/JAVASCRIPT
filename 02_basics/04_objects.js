//const tinderuser = new Object()    //singleton object 
const tinderuser = {}   //non singleton object

tinderuser.id = "123abc"
tinderuser.name = "pappu"
tinderuser.isLoggedIn = false

// console.log(tinderuser); // {}

const regularuser = {
    email:"pappu@gmail.com",
    fullname: {
        userfullname:{
            firstname: "pappu",
            lastname: "kumar",
        }
    }
}

 console.log(regularuser.fullname.userfullname.firstname);
const obj1 ={1: "one", 2: "two", 3: "three"}
const obj2 = {4: "four", 5: "five", 6: "six"}

// const obj3 = {obj1,obj2}
// const obj3 = Object.assign(obj1,obj2)
// console.log(obj3); // { '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six' }
// const obj3 = Object.assign({},obj1,obj2)

const obj3 = {...obj1,...obj2} // spread operator
// console.log(obj3); // { '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six' } 
// console.log(obj3);

const user = [
    {
        id:1,
        email: "pap@gmail.com"
    },
        {
        id:1,
        email: "pap@gmail.com"
    },
        {
        id:1,
        email: "pap@gmail.com"
    }
]

user[1].email
console.log(user[1].email);
// console.log(tinderuser); 

// console.log(Object.keys(tinderuser)); // [ 'id', 'name', 'isLoggedIn' ]
// console.log(Object.values(tinderuser)); // [ '123abc', 'pappu', false ]
// console.log(Object.entries(tinderuser)); // [ [ 'id', '123abc' ], [ 'name', 'pappu' ], [ 'isLoggedIn', false ] ]


// console.log(tinderuser.hasOwnProperty("id")); // true
// console.log(tinderuser.hasOwnProperty("email")); // false


const course = {
    courseName: "javascript",
    price: 199,
    courseInstructor: "hitesh",
}

// 

const{ courseInstructor: instructor } = course

// console.log(courseInstructor); // undefined
console.log(instructor); // hitesh


// {
//     name: "pappu",
//     course: "javascript",
//     price: free,
// }

const courses = {
coursesname: "js in hindi",
price: "999",
coursesInstructor: "hitesh"
};



const {coursesInstructor} = courses;
console.log(coursesInstructor);
console.log(courses.coursesInstructor);


