# Todo List API

A simple, lightweight Express-based REST API for managing a todo list. The project also serves interactive API documentation using Swagger UI.

## Why SQLite?

This project uses SQLite because it stores everything in a single file, needs zero setup beyond running the app, and keeps data around between restarts.

## Database File

The database lives in `tasks.db` at the project root. It is created automatically the first time the app runs, and it is usually git-ignored so each fresh clone starts with a clean database.

![alt text](db.png)
![alt text](query.png)

## How to Install & Run

Start the project with:

```bash
npm start
```

Once started, the server runs at `http://localhost:3000`. You can access the interactive API docs at `http://localhost:3000/api-docs`.

---

## API Endpoints

| Method | Endpoint | Description | Request Body | Success Response | Error Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GET** | `/` | Retrieve API metadata | None | `200 OK` (JSON metadata) | N/A |
| **GET** | `/health` | Verify application status | None | `200 OK` (`{"status":"ok"}`) | N/A |
| **GET** | `/tasks` | Retrieve all tasks | None | `200 OK` (Array of tasks) | N/A |
| **POST** | `/tasks` | Create a new task | `{ "title": "string" }` | `201 Created` | `400 Bad Request` |
| **GET** | `/tasks/:id` | Retrieve a specific task by ID | None | `200 OK` (Array containing task) | `404 Not Found` |
| **PUT** | `/tasks/:id` | Update a task's title and status | `{ "title": "string", "done": boolean }` | `201 Created` | `404 Not Found` |
| **DELETE** | `/tasks/:id` | Remove a task by ID | None | `201 Created` | `404 Not Found` |

![alt text](image.png)
---

## Example Request & Response

Below is an example output of running a `curl -i` request to fetch all tasks:

```http
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: text/html; charset=utf-8
Content-Length: 39
ETag: W/"27-UKPnnYPDCz2z60JFNFWcBr7WaLo"
Date: Mon, 27 Jul 2026 08:51:19 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"title":"string","done":true}]
```
