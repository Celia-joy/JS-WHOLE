const greetings = require("./greeting");
const math = require("./math")
console.log(greetings.morning);
console.log(greetings.evening);
console.log(greetings.greet("Celia"));
console.log(math.add(5,7));
console.log(math.multiply(1,4));

const utils = require('./utils');
console.log('Safe file path example:', utils.getSafePath('greeting.txt'));
console.log('Your system info:', utils.getSystemInfo());
utils.writeGreeting('Celia');


setTimeout(() => {
  utils.readGreeting((err, data) => {
    if (err) {
      console.error('Error reading file:', err.message);
    } else {
      console.log('Content read from file:');
      console.log(data);
    }
  });
}, 1000);