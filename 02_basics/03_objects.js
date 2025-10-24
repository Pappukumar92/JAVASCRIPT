// singleton
// Object.create

//  object literals

const mySym = Symbol("key1")


const jsuser = {
    name:"pappu",
    "full name": "pappu kumar",
    [mySym]: "mykey1",
    age : 23,
    location : "delhi",
    email: "pappu@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["monday", "saturday",],
}

// console.log(jsuser.email); //
// console.log(jsuser["email"]); //
// console.log(jsuser["full name"]); // pappu kumar
// console.log(jsuser[mySym]); // mykey1
// console.log(jsuser.location);


// jsuser.email = "pappu@chatgpt.com"
// Object.freeze(jsuser) // freeze the object


// jsuser.email = "pappu@gogle.com"    // trying to change after freezing
// console.log(jsuser);


jsuser.greetings = function(){
    console.log("hello js user");   
}

jsuser.greetingstwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}
console.log(jsuser.greetings()); // hello js user
console.log(jsuser.greetingstwo());