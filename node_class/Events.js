const EventEmitter = require("events");
const myEmitter = new   EventEmitter();

myEmitter.on("greet", (name)=>{
    console.log(`Hello ${name}! Welcome to events!`);
})

myEmitter.on("err", (err)=>{
    console.log("Oops:", err.message);
})

myEmitter.emit("greet", "Celia" );
myEmitter.emit("Error", new Error("Test error"));