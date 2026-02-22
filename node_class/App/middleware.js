function myMiddleware(req, res, next){
    console.log("URL", req.url);
    req.customData = "Added by middleware!";
    next();
}

app.use(myMiddleware);
app.use("/admin", myMiddleware);
app.get("/special", myMiddleware, (req, res)=>{});

function logger(options){
    return function(req, res, next){
        if(options.level === "dev"){
            console.log(`DEV LOG: ${req.method} ${req.url}`);
        }
        next();
    };
}

app.use(logger({ level: "dev"}));

function checkAuth(req, res, next){
    if(req.query.secret === "butare223!"){
        next();
    }
    else{
        res.status(401).send("Unauthorized! Need ?secret=butare223!");
    }
}

app.get("/api/users", checkAuth, (req, res)=>{

});