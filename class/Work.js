const http = require("http");
let orders = [
    {id:1, name:"Celia", Order:"Pizza" },
    {id:2, name:"Joy", Order:"Fish" },
    {id:3, name:"Rick", Order:"Fries" },
    {id:4, name:"Mado", Order:"Chicken" },
];
const server = http.createServer((req, res)=>{
    const  {method, url} = req;
    // GET PART
    if (url === "/orders" &&  method === "GET" ){
        res.write(200, "Ok we got your order");
        res.end(JSON.stringify(orders))
    }
    else {
        res.write(404, "The command you entered isn't correct");
        res.end(JSON.stringify(orders));
    }
    //POST PART
    const New_order = {id:5, name:"Claude", Order:"Smoothie" };
    orders.push(New_order);
    res.write(201, "Created");
    res.end(JSON.stringify(orders));

    //UPDATE PART 
    orders[id = 2]= {id:2, name:"Joy", Order:"Brochette"}
    res.write(200, "Ok the order has been created");
    res.end(JSON.stringify(orders));

    //DELETE PART
    orders.splice({id:1, name:"Celia", Order:"Pizza" });
    res.write(200 ,"Ok the order has been deleted");
    res.end(JSON.stringify(orders));

});
server.listen(4000);