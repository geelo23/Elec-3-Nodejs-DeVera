# N4 - Basic HTTP Server

Run `node .\server.js` from this folder. The built-in `http` server listens on port 8000.

| URL | Response |
| --- | --- |
| `/` | Home page with the student's name and section. |
| `/about` | Short student description. |
| `/contact` | Contact page. |
| Any other path | 404 HTML page with “Page not found”. |

Successful pages return status 200 and `text/html`; unknown paths return status 404 and `text/html`.
