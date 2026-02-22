const name="Celia Joy";
const  age="15";
console.log("I'm by the names of", ":", name, "and my age is", ":", age)

function add (num1,num2){
    return num1+num2;
}
function subtract(num1,num2){
    return num1-num2;
}
function divide(num1,num2){
return num1/num2;
}
function multiply(num1,num2){
    return num1*num2;
}
let num1=32;
let num2=16;

const thesum = add(num1, num2);
const thedifference = subtract(num1, num2);
const theproduct = multiply(num1, num2);
const thequotient = divide(num1, num2);

console.log("the sum of the two numbers is", thesum);
console.log("the difference of the two numbers is", thedifference);
console.log("the product of the two numbers is", theproduct);
console.log("the quotient of the two numbers is", thequotient);

for(i=0;i<=5;i++){
    console.log("Number must be", i);
}

if(age<15){
    console.log("Still young, you can't go in night club");
}
else if(age===15){
console.log("Show me your ID");
}
else{
    console.log("You can enter and have fun");
}


