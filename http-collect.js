const http = require('http');

const url = process.argv[2];
let collectedData = '';

http.get(url, (response) => {
  
  response.setEncoding('utf8');
  
  
  response.on('data', (chunk) => {
    collectedData += chunk;
  });
  
  
  response.on('end', () => {
    console.log(collectedData.length);
    console.log(collectedData);
  });
  
  
  response.on('error', (err) => {
    console.error('Ошибка:', err);
  });
});