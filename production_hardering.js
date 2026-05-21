const http = require('http');

const port = process.env.PORT || process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS' && req.url === '/health') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true }));
  }

  if (req.method === 'GET' && req.url === '/boom') {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    return res.end('Internal Server Error');
  }

  res.writeHead(404);
  res.end();
});

server.listen(port);