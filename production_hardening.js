const http = require('http');

// Використовуємо порт зі змінних середовища або аргументів, за замовчуванням 3000
const port = process.env.PORT || process.argv[2] || 3000;

// Виносимо заголовки безпеки та CORS в окремий об'єкт для зручності
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Access-Control-Allow-Origin': '*' 
};

const server = http.createServer((req, res) => {
  // 1. Обробка CORS OPTIONS запиту для /health
  if (req.method === 'OPTIONS' && req.url === '/health') {
    res.writeHead(204, securityHeaders);
    return res.end();
  }

  // 2. Обробка GET /health
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, {
      ...securityHeaders,
      'Content-Type': 'application/json'
    });
    return res.end(JSON.stringify({ ok: true }));
  }

  // 3. Обробка GET /boom (симуляція помилки)
  if (req.method === 'GET' && req.url === '/boom') {
    try {
      // Штучно викликаємо помилку
      throw new Error('Simulated internal application error');
    } catch (error) {
      // Відловлюємо помилку (catch), щоб сервер продовжував працювати
      res.writeHead(500, {
        ...securityHeaders,
        'Content-Type': 'text/plain'
      });
      return res.end('Internal Server Error');
    }
  }

  // Обробка невідомих маршрутів (404)
  res.writeHead(404, {
    ...securityHeaders,
    'Content-Type': 'text/plain'
  });
  res.end('Not Found');
});

server.listen(port, () => {
  console.log(`Production server running on port ${port}`);
});