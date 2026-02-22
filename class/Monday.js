var http = require("http");
const students = [
    {id:1, name:"Celia", age:14},
    {id:2, name:"Joy", age:15}
]
var server = http.createServer(function(req, res){
    if(req.url == "/"){
        res.end("Welcome to my api")
    }
    else if(req.url =="/students"){
        res.end(JSON.stringify(students))
    }
    else{
        res.end("api not found")
    }

});
server.listen(3010);
console.log("Node.js on web sever is running ...")