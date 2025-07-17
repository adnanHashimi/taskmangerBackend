const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

const { protect } = require("../middleware/authMidleware");
const {
  validateTaskUpdate,
  validateTaskCreate,
} = require("../middleware/validators/taskValidators");

router.use(protect);

router.post("/PostTask", validateTaskCreate, taskController.createTask);
router.get("/getAllTasks", taskController.getAllTasks);
router.get("/:id", taskController.getTaskById);
router.put("/:id", validateTaskUpdate, taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

module.exports = router;
