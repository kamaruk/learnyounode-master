const fs = require('fs');
const path = require('path');

const directory = process.argv[2];
const ext = '.' + process.argv[3];

fs.readdir(directory, (err, files) => {
  if (err) throw err;
  
  files
    .filter(file => path.extname(file) === ext)
    .forEach(file => console.log(file));
});