let days =["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
for(let i=0;i< days.length; i++){
    let day= days[i]

    switch (day) {
    case "Monday":
    case "Thursday":
        console.log(day+ ":",  "posho");
        break; 

    case"Tuesday":
    case "Friday":
        console.log( day+ ":",  "rice");
        break;
    case "Wednesday":
        console.log( day+ ":",   "meat");
        break;
   
    case "Saturday":
        console.log( day +   ":", "chips");
        break;
    case "Sunday":
        console.log(day+  ":",   "matoke");
        break;

        default:
        console.log("Invalid day.");
        break;
    }        
}

