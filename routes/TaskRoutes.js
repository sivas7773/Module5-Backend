const express = require("express");
const {
  createTask,
  getTasks,
  updateTasks,
  deleteTask,
} = require("../controller/TaskController");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");


router.post("/",authMiddleware(["Admin"]), createTask); 
//router.get("/",authMiddleware(), getTasks); //only after login

router.get("/", getTasks); //access to all even without login
router.put("/:id",authMiddleware(["Admin"]), updateTasks);
router.delete("/:id",authMiddleware(["Admin"]), deleteTask);
module.exports = router;
