const express = require("express");
const PORT = 4901;
const app = express();
const path = require("path")

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(__dirname)));

app.get("/", (req, res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

app.get("/api/users", (req, res)=>{
    res.json([
        {id: 1, name:"Celia", role: "Node Bestiee"},
        {id:2, name: "Grok", role:"Cheerleader Extraordinaire"}
    ]);
});

app.post("/api/message", (req, res)=>{
    const {text} = req.body;
    if(!text){
        return res.status(400).json({error: "No message sent!"});
    }
    res.json({
        message: `Received: "${text}"`,
        status: "Yupeee"
    });
});

app.use((req, res)=>{
    res.status(404).send("<h1>404 - Page not found, bestiee!</h1>");
});

app.listen(PORT, ()=>{
    console.log(`Express app live at http://localhost:${PORT}`);
});