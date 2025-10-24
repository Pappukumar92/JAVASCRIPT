//A function is a reusable block of code that performs a specific task.

function saymyname()
{
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
}
// saymyname()


// function addTwoNumbers(num1,num2)
// {
//     console.log(num1 + num2);
// }


addTwoNumbers(3,4)   //7
addTwoNumbers(3,"4")   //34
addTwoNumbers(3,"a")   //3a



function addTwoNumbers(num1,num2)
{
    // let result = num1 + num2
    // return result
    return num1 + num2
}
const result = addTwoNumbers(3,5)
// console.log("Result:",result);



function loginUserMessages(username = "sam")
{
    if(username === undefined)             //  !username , This checks whether username is falsy, meaning its value is treated as false
    {
        console.log("Please enter a username");
        return
    }
    return `${username} just logged in`
}
// console.log(loginUserMessages("pappu"))

// console.log(loginUserMessages(""))  // just logged in
// console.log(loginUserMessages())    //undefined just logged in 
// console.log(loginUserMessages("hitesh")) 




function calculateCartPrice(val1, val2,...num1)
{
    return num1
}
console.log(calculateCartPrice(200,300,400))

 

const user = {
    username: "hitesh",
    prices: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.prices}`);
}

handleObject(user);
