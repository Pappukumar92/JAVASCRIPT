// Dates

/*

let myDate = new Date() //current date and time
console.log(myDate.toString()); //2023-10-05T07:25:00.000Z
console.log(myDate.toDateString()); //Thu Oct 05 2023
console.log(myDate.toTimeString()); //07:25:00 GMT+0530 (India Standard Time)
console.log(myDate.toLocaleString()); //10/5/2023, 7:25:00 AM
console.log(myDate.toLocaleDateString()); //10/5/2023
console.log(myDate.toLocaleTimeString()); //7:25:00 AM
console.log(myDate.toISOString()); //2023-10-05T07:25:00.000Z
console.log(myDate.toUTCString()); //Thu, 05 Oct 2023 07:25:00 GMT
console.log(myDate.toLocaleString("en-IN")); //10/5/2023, 7:25:00 AM
console.log(myDate.toLocaleString("en-US")); //10/5/2023, 7:25:00 AM
console.log(myDate.toLocaleString("en-GB")); //5/10/2023, 7:25:00 AM

*/

let myCreatedDate = new Date(23,0,23) //23 Jan 2023
console.log(myCreatedDate.toDateString()); //2023-01-23T00:00:00.000Z

let mycreatedDate = new Date(23,0,23,5,3) //23 Jan 2023 5:03 AM
// console.log(myCreatedDate.toLocaleString()); //1/23/2023, 5:03:00 AM

let myTimeStamp = Date.now() //current timestamp in milliseconds

// console.log(myTimeStamp); //1696488300000
// console.log(myTimeStamp/1000); //1696488300
// console.log(Math.floor(Date.now()/1000)); //1696488300
// console.log(myCreatedDate.getTime()); //1674426180000

let newDate = new Date()
console.log(newDate); //2023-10-05T07:25:00.000Z
console.log(newDate.getFullYear()); //2023
console.log(newDate.getMonth()); //9 (0-11)
console.log(newDate.getDate()); //5
console.log(newDate.getDay()); //4 (0-6)

newDate.toLocaleString('default', 
    { weekday: 'long' }) //Thursday






