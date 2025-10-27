// import "./something.js" // hoisting. move all imports to the top.

// import on its own, JS is simply executing everything in that file

import someData from "./something.js"
//1. JS will execute everything inside "something.js"
//3. JS will receive the exported object from "something.js" and will store it insode someData variable. 

console.log(someData.someUser)
console.log(someData.someBook)

console.log("Testing")

let someVar = 10;
someVar += 30
console.log(someVar)

// setInterval(() => {
//   console.log("happening every second")
// }, 1000)

