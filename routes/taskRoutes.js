const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  getSummary,
} = require("../controllers/taskController");

// Summary route
router.get("/summary", getSummary);

// Get all tasks and create a task
router.route("/")
  .get(getTasks)
  .post(createTask);

// Get, update and delete a task by ID
router.route("/:id")
  .get(getTask)
  .patch(updateTask)
  .delete(deleteTask);

module.exports = router;