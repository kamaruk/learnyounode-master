const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method !== 'POST') {
    res.statusCode = 405; 
    return res.end('Only POST requests are accepted\n');
  }
  
  let body = '';
  
  
  req.on('data', (chunk) => {
    body += chunk.toString();
  });
  
  
  req.on('end', () => {
    res.end(body.toUpperCase());
  });
  
  
  req.on('error', (err) => {
    console.error('Ошибка при получении данных:', err);
    res.statusCode = 500;
    res.end('Internal Server Error');
  });
});

server.listen(port);