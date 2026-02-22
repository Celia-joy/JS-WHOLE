const path = require('path');
const os = require('os');
const fs = require('fs');

module.exports = {
  getSafePath: (filename) => path.join(__dirname, 'data', filename),

  getSystemInfo: () => ({
    platform: os.platform(),
    cpus: os.cpus().length,
    freeMem: (os.freemem() / 1024 / 1024).toFixed(2) + ' MB free',
    totalMem: (os.totalmem() / 1024 / 1024).toFixed(2) + ' MB total'
  }),

  writeGreeting: (name) => {
    const filePath = module.exports.getSafePath('greeting.txt');
    const content = `Hello ${name} from Node.js on ${os.platform()}!\n`;
    fs.writeFile(filePath, content, (err) => {
      if (err) {
        console.error('Error writing file:', err.message);
      } else {
        console.log('Greeting file saved successfully!');
      }
    });
  },

  readGreeting: (callback) => {
    const filePath = module.exports.getSafePath('greeting.txt');
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        callback(err);
      } else {
        callback(null, data);
      }
    });
  }
};