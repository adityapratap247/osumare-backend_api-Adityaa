// Temporary in-memory data. Data resets whenever the server restarts.
const tasks = [
  { id: 1, title: "Prepare assignment", description: "Complete the Osumare API assignment", completed: false },
  { id: 2, title: "Test API", description: "Test all endpoints using Postman", completed: false }
];
let nextId = 3;

function getNextId() {
  return nextId++;
}

module.exports = { tasks, getNextId };
