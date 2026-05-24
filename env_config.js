const http = require('http');

// Пріоритет: 1. Змінна середовища PORT -> 2. Аргумент командного рядка -> 3. Дефолтний порт 3000
const port = process.env.PORT || process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Обробляємо маршрут GET /
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('OK');
  } else {
    // Для інших маршрутів
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});