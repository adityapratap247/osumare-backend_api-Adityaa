# Approach and Algorithm

## Data structure
The application uses a JavaScript array named `tasks` to store task objects. Each task has an integer `id`, `title`, `description`, and boolean `completed` field. This satisfies the assignment requirement to avoid a database.

## CRUD flow
1. **Create:** validate title and description, generate a new ID, create a task object, and push it into the array.
2. **Read all:** copy the array, apply optional filters and sorting, then slice the result for pagination.
3. **Read one:** convert the route parameter to a number and find the matching task.
4. **Update:** find the task, validate supplied fields, then update those fields.
5. **Delete:** find the task index and remove it with `splice`.

## Validation and errors
Required fields are checked for non-empty strings. The `completed` field must be boolean when supplied. Invalid input returns `400`; missing task returns `404`; successful creation returns `201`; successful reads, updates and deletes return `200`.

## Limitations
Because storage is in memory, data is lost when the process restarts. This is intentional for the assignment and avoids using a database.
