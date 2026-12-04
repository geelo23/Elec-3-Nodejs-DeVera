# N6 - Middleware and API Testing

This project extends the N5 students API with a request logger and JSON response-header middleware. It uses only Node.js built-in modules and keeps its data in memory.

## Run and test

```powershell
node .\server.js
```

In another terminal, run the endpoint checks:

```powershell
node .\test-api.js
```

The checks cover listing students, retrieving one student, creating one, updating it, and deleting it. They verify the response status, JSON content type, and returned data. Each request is also printed by the logger in the server terminal.

For manual API testing in Postman, import [N6_collection.json](N6_collection.json) and run its five requests in order. The POST request saves the created ID for the PUT and DELETE requests.

## Endpoints

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/api/students` | Returns all students. |
| GET | `/api/students/:id` | Returns one student or a 404 JSON message. |
| POST | `/api/students` | Adds a student and returns it with status 201. |
| PUT | `/api/students/:id` | Updates an existing student. |
| DELETE | `/api/students/:id` | Removes and returns an existing student. |

See [N6_answers.docx](../N6_answers.docx) for the middleware explanation.
