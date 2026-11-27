# Testing Guide

Start the server with `npm install` followed by `npm start`.

Use Postman or curl:

```bash
# Health check
curl http://localhost:5000/

# Get all tasks
curl http://localhost:5000/tasks

# Get one task
curl http://localhost:5000/tasks/1

# Create task
curl -X POST http://localhost:5000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Demo task\",\"description\":\"Test create endpoint\"}"

# Update task
curl -X PUT http://localhost:5000/tasks/1 -H "Content-Type: application/json" -d "{\"completed\":true}"

# Delete task
curl -X DELETE http://localhost:5000/tasks/1
```

Also test invalid cases:
- `POST /tasks` with missing title or description should return `400`.
- `GET /tasks/9999` should return `404`.
- `GET /tasks?completed=maybe` should return `400`.
- `GET /not-a-route` should return `404`.
