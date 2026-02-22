function Student(fname,(name,age,gender)){
    this.name ={
        first:fName,
        last:lname
    };
    this.name = "Joy";
    this.age = 15;
    this.gender = "female";
    this.greeting = function(){
        console.log("Hello"+this.name);
    }
    this.valid = function(){
        console.log(this.age);
    }
}

class Animal() => {
    eat(){
        console.log("Farming");
    }
}
class Dog extends Animal(){
    eat(){console.log(Bark);
        bark(){
            console.log
        }
    }
}