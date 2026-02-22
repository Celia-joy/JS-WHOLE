const http = require("http");
const PORT = 4900;
const url = require("url");

const server = http.createServer((req, res)=>{
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    res.writeHead(200, {"Content-Type": "text/html"});

    if(pathname === "/"){
        res.end('Hello from Celia\'s Node.js Server!');
    }
    else if(pathname === "/about"){
        res.end('<h2>About Page</h2><p>Learning Node step by step!</p>');
    }
    else {
        res.writeHead(404);
        res.end('<h1>404 - Not Found</h1>');
    }
});

server.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
});