const fs = require('fs');

// Create welcome.txt file
fs.writeFileSync('welcome.txt', 'Hello Node');

// Read and console.log the content
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log(data);
