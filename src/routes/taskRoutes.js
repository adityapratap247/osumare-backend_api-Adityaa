const express = require("express");
const controller = require("../controllers/taskController");
const optionalAuth = require("../middleware/auth");

const router = express.Router();

router.get("/", controller.listTasks);
router.get("/:id", controller.getTask);
router.post("/", optionalAuth, controller.createTask);
router.put("/:id", optionalAuth, controller.updateTask);
router.delete("/:id", optionalAuth, controller.deleteTask);

module.exports = router;
