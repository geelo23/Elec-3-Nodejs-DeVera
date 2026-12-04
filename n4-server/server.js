// Name: De Vera, John Angelo | Section: IV-BSIT C | Activity: N4 | Date: 2026-12-04
const http = require('node:http');

const pages = {
  '/': {
    title: 'Home',
    content: '<h1>Welcome!</h1><p>My name is De Vera, John Angelo.</p><p>Section: IV-BSIT C</p>',
  },
  '/about': {
    title: 'About',
    content: '<h1>About Me</h1><p>I am an Information Technology student learning how to build web servers and APIs with Node.js.</p>',
  },
  '/contact': {
    title: 'Contact',
    content: '<h1>Contact</h1><p>Thanks for visiting my page. You can reach me through our class or school communication channels.</p>',
  },
};

function renderPage(title, content) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title} | N4 Basic HTTP Server</title>
    <style>
      body { max-width: 720px; margin: 4rem auto; padding: 0 1.5rem; color: #172033; font: 1.1rem/1.6 system-ui, sans-serif; }
      nav { display: flex; gap: 1rem; margin-bottom: 2rem; }
      a { color: #155eef; }
      main { padding: 2rem; border: 1px solid #d5dbea; border-radius: 12px; }
    </style>
  </head>
  <body>
    <nav><a href="/">Home</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
    <main>${content}</main>
  </body>
</html>`;
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const page = pages[pathname];

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  if (!page) {
    res.writeHead(404);
    res.end(renderPage('404 - Page not found', '<h1>Page not found</h1><p>The page you requested does not exist.</p>'));
    return;
  }

  res.writeHead(200);
  res.end(renderPage(page.title, page.content));
});

server.listen(8000, () => {
  console.log('N4 server for De Vera, John Angelo (IV-BSIT C) is running at http://localhost:8000');
});
