const fs = require('fs');
const path = require('path');

module.exports = (dir, ext, callback) => {
  fs.readdir(dir, (err, files) => {
    if (err) return callback(err);
    
    const filtered = files.filter(f => path.extname(f) === '.' + ext);
    callback(null, filtered);
  });
};