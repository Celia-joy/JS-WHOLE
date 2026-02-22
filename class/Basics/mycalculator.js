function add(number1, number2){ 
    return number1+number2
}
function subtract(number1, number2){
    return number1-number2
    }
function multiply(number1, number2){
    return number1*number2
    }

        function divide(number1, number2){
    if(number2 !== 0){
        return number1 / number2
    } else {
    
        return "Impossible: Cannot divide by 0" 
    }
}
console.log("the sum of 4 and 6 is "+add(4,6))
console.log("the difference between 6 and 3 is "+subtract(6,3))
console.log("the product of 4 and 6 is "+multiply(4,6))
console.log("the quotient of 10 and 2 is "+divide(10,2))