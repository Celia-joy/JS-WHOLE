let http = require("http")
let calculator = require("./calculator")
let server = http.createServer(function(req, res){
    if(req.url === "/add"){
        res.end(calculator.add(3,5))
    }
    else{
        res.end("API not found")
    }
})
server.listen(3011);
console.log("Application running our calculator on port 3011");