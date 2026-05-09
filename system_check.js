const os = require('os');

console.log("--- System Security Check ---");
console.log("Operating System: " + os.type());
console.log("Total Memory: " + (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB");
console.log("Free Memory: " + (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + " GB");
console.log("User Info: " + os.userInfo().username);
const fs = require('fs');
const logData =` Check at ${new Date()}: ${os.freemem()} bytes free\n`;

fs.appendFileSync('memory_log.txt', logData);
console.log("Memory report saved to memory_log.txt")