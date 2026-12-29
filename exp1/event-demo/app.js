
const EventEmitter = require('events');

// Create custom EventEmitter
class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

// DOM-like event handling
myEmitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

myEmitter.on('exit', () => {
    console.log("Exit event triggered. Goodbye!");
});

// Trigger events
myEmitter.emit('greet');
myEmitter.emit('exit');

// Event loop visualization
console.log("\nEvent Loop Started");

setTimeout(() => {
    console.log("setTimeout executed");
}, 0);

setImmediate(() => {
    console.log("setImmediate executed");
});

process.nextTick(() => {
    console.log("process.nextTick executed");
});

console.log("Synchronous code executed");
