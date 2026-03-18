const http = require('http');

const urls = process.argv.slice(2);
const results = [];
let count = 0;

function fetchUrl(index) {
  let collectedData = '';
  
  http.get(urls[index], (response) => {
    response.setEncoding('utf8');
    
    response.on('data', (chunk) => {
      collectedData += chunk;
    });
    
    response.on('end', () => {
      results[index] = collectedData;
      count++;
      
      if (count === 3) {
        results.forEach(result => console.log(result));
      }
    });
    
    response.on('error', (err) => {
      console.error('Ошибка:', err);
    });
  }).on('error', (err) => {
    console.error('Ошибка при выполнении запроса:', err);
  });
}

for (let i = 0; i < urls.length; i++) {
  fetchUrl(i);
}