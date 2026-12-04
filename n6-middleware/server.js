// Name: De Vera, John Angelo | Section: IV-BSIT C | Activity: N6 | Date: 2026-12-04
const http = require('node:http');

let students = [
  { id: 1, name: 'De Vera, John Angelo', course: 'BSIT', year: 4 },
  { id: 2, name: 'Maria Santos', course: 'BSIT', year: 3 },
  { id: 3, name: 'Juan Dela Cruz', course: 'BSIT', year: 2 },
];

function loggerMiddleware(req, res, next) {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();
}

function jsonHeaderMiddleware(req, res, next) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode);
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(new Error('Request body must be a JSON object.'));
          return;
        }
        resolve(parsed);
      } catch {
        reject(new Error('Request body must contain valid JSON.'));
      }
    });
    req.on('error', reject);
  });
}

async function handleRoutes(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');
  const routeMatch = pathname.match(/^\/api\/students(?:\/([^/]+))?$/);

  if (!routeMatch) {
    sendJson(res, 404, { message: 'Route not found.' });
    return;
  }

  const id = routeMatch[1];
  const studentIndex = id === undefined ? -1 : students.findIndex((student) => String(student.id) === id);

  if (req.method === 'GET' && id === undefined) {
    sendJson(res, 200, students);
    return;
  }

  if (req.method === 'GET' && id !== undefined) {
    if (studentIndex === -1) {
      sendJson(res, 404, { message: `Student with ID ${id} not found.` });
      return;
    }
    sendJson(res, 200, students[studentIndex]);
    return;
  }

  if (req.method === 'POST' && id === undefined) {
    let studentData;
    try {
      studentData = await readJsonBody(req);
    } catch (error) {
      sendJson(res, 400, { message: error.message });
      return;
    }

    const newId = Math.max(...students.map((student) => student.id), 0) + 1;
    const newStudent = { ...studentData, id: newId };
    students.push(newStudent);
    sendJson(res, 201, newStudent);
    return;
  }

  if (req.method === 'PUT' && id !== undefined) {
    if (studentIndex === -1) {
      sendJson(res, 404, { message: `Student with ID ${id} not found.` });
      return;
    }

    let updates;
    try {
      updates = await readJsonBody(req);
    } catch (error) {
      sendJson(res, 400, { message: error.message });
      return;
    }

    students[studentIndex] = { ...students[studentIndex], ...updates, id: students[studentIndex].id };
    sendJson(res, 200, students[studentIndex]);
    return;
  }

  if (req.method === 'DELETE' && id !== undefined) {
    if (studentIndex === -1) {
      sendJson(res, 404, { message: `Student with ID ${id} not found.` });
      return;
    }

    const [removedStudent] = students.splice(studentIndex, 1);
    sendJson(res, 200, removedStudent);
    return;
  }

  sendJson(res, 405, { message: 'Method not allowed for this endpoint.' });
}

function runMiddleware(req, res, middleware, index) {
  if (index === middleware.length) {
    handleRoutes(req, res).catch((error) => {
      console.error('Request failed:', error);
      if (!res.headersSent) {
        sendJson(res, 500, { message: 'Internal server error.' });
      } else {
        res.end();
      }
    });
    return;
  }

  middleware[index](req, res, () => runMiddleware(req, res, middleware, index + 1));
}

const middleware = [loggerMiddleware, jsonHeaderMiddleware];
const server = http.createServer((req, res) => {
  runMiddleware(req, res, middleware, 0);
});

server.listen(8000, () => {
  console.log('N6 API for De Vera, John Angelo (IV-BSIT C) is running at http://localhost:8000');
});
