const http = require('http');
const fs = require('fs');

const port = process.argv[2];
const filePath = process.argv[3];

http.createServer((req, res) => {
  fs.createReadStream(filePath).pipe(res);
}).listen(port);