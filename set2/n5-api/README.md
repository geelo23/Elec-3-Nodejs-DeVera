# N5 - REST-style Students API

Run the API from this folder with `node .\server.js`. It listens on port 8000 and stores its sample data in memory, so changes reset when the server restarts.

All responses are JSON. Each student has an `id`, `name`, `course`, and `year`.

| Method | Endpoint | What it does |
| --- | --- | --- |
| GET | `/api/students` | Returns all students. |
| GET | `/api/students/:id` | Returns one student, or a 404 JSON message if the ID does not exist. |
| POST | `/api/students` | Adds a student from a JSON body and returns it with status 201. The server assigns the ID. |
| PUT | `/api/students/:id` | Updates the supplied fields of an existing student and returns the updated student. |
| DELETE | `/api/students/:id` | Removes an existing student and returns the removed student. |

Example POST body:

```json
{
  "name": "Alex Rivera",
  "course": "BSIT",
  "year": 2
}
```

Missing IDs return 404. Invalid JSON or a non-object request body returns 400.
