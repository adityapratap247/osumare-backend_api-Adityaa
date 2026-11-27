# Osumare Task Management API

A simple REST API built with Node.js and Express. Tasks are stored in an in-memory array; no database is used.

## Requirements
- Node.js 18+ recommended
- npm

## Run locally
1. Extract this ZIP and open the project folder in VS Code.
2. Open a terminal in this folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. (Optional) Copy `.env.example` to `.env`. Set `API_TOKEN` if you want to protect write routes.
5. Start the server:
   ```bash
   npm start
   ```
6. Open `http://localhost:5000/` or send requests to `http://localhost:5000/tasks`.

For development with auto-restart: `npm run dev`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update task fields |
| DELETE | `/tasks/:id` | Delete a task |

### Create a task
`POST /tasks` with JSON:
```json
{
  "title": "Complete assignment",
  "description": "Finish and test the API"
}
```
Returns `201 Created`.

### Update a task
`PUT /tasks/1` with any fields to update:
```json
{ "completed": true }
```
This implementation allows partial updates on the required PUT route.

### List options
- `GET /tasks?page=1&limit=10` — pagination (maximum limit 100)
- `GET /tasks?completed=false` — filter by completion
- `GET /tasks?q=assignment` — search title and description
- `GET /tasks?sortBy=title&order=asc` — sort by `id` or `title`

## Authentication (optional)
If `API_TOKEN` is set in `.env`, include this header on POST, PUT and DELETE:
`Authorization: Bearer YOUR_TOKEN`

If no token is configured, write routes are open for easy local testing.

## Status codes
- `200 OK`: successful read, update or delete
- `201 Created`: task created
- `400 Bad Request`: invalid ID, JSON or task fields
- `401 Unauthorized`: missing/invalid token when authentication is enabled
- `404 Not Found`: task or route does not exist
- `500 Internal Server Error`: unexpected server error

## Notes
The task array is in memory. All tasks reset when the server stops or restarts. See `docs/API_DOCUMENTATION.md` and `docs/APPROACH.md` for more details.
