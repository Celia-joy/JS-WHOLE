const http = require('http');
const PORT = 3000;
const server = http.createServer((req, res)=>{
    res.writeHead(200, 'Content-Type:text/plain');
    res.end('Welcome to the node js cat revision');
});
server.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});

const eventEmitter = require('events');
const myEmitter = new eventEmitter();
myEmitter.on('greet', (name)=>{
    console.log(`Helloooo ${name}!`);
})
myEmitter.emit('greet', 'Celia');
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use((req, res, next)=>{
    console.log(`${req.method} ${req.url} at ${new Date}`);
});
app.get('/error', (req, res, next)=>{
    const err = new Error('Something went wrong');
});
app.use((err,req,res, next)=>{
    console.error(err.stack);
    res.status(500).send('Server Error!Please try again');
});
app.post('/login', (req, res)=>{
    console.log(req.body);
    res.send("Login successfully");
});
const url = require('url')
const fullUrl = 'http://localhost:3000/search?course=Node.js&student=Celia&score=100';
const parsedUrl = new URL(fullUrl, 'http://localhost:3000');
const params = parsedUrl.searchParams;
const course = params.get('course');
const student = params.get('student');
const score = params.get('score');
console.log('Course name: ', course);
console.log('Student: ', student);
console.log('Score: ', score);
console.log("All query params", Object.fromEntries(params));
app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});
