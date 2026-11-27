# API Documentation

Base URL: `http://localhost:5000`

All request and response bodies use JSON.

## 1. Get all tasks
**GET** `/tasks?page=1&limit=10`

Example response (`200`):
```json
{
  "success": true,
  "pagination": { "page": 1, "limit": 10, "total": 2, "totalPages": 1 },
  "data": [
    { "id": 1, "title": "Prepare assignment", "description": "Complete the Osumare API assignment", "completed": false }
  ]
}
```

## 2. Get task by ID
**GET** `/tasks/1`

Success: `200`; missing task: `404`; malformed ID: `400`.

## 3. Create task
**POST** `/tasks`
Header: `Content-Type: application/json`

Body:
```json
{ "title": "Write documentation", "description": "Document endpoints and examples" }
```
Success: `201 Created`. Missing/invalid title or description: `400 Bad Request`.

## 4. Update task
**PUT** `/tasks/1`

Body (one or more fields):
```json
{ "title": "Updated title", "completed": true }
```
Success: `200`; missing task: `404`; invalid body: `400`.

## 5. Delete task
**DELETE** `/tasks/1`

Success: `200`; missing task: `404`.

## Optional query parameters
- `page`, `limit`: pagination
- `completed=true|false`: filter by completion
- `q`: search title and description
- `sortBy=id|title`, `order=asc|desc`: sorting

## Error response shape
```json
{ "success": false, "message": "Task not found" }
```
