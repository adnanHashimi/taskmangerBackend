const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

exports.createTask = asyncHandler(async (req, res) => {
  const { title, description, status } = req.body;
  const task = await Task.create({
    title,
    description,
    status,
    user: req.user.id,
  });
  res.status(201).json(task);
});

exports.getAllTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user.id });
  res.status(200).json(tasks);
});

exports.getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(200).json(task);
});

exports.updateTask = asyncHandler(async (req, res) => {
  const updatedTask = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true, runValidators: true }
  );
  if (!updatedTask)
    return res.status(404).json({ message: "Task not found or unauthorized" });
  res.status(200).json(updatedTask);
});

exports.deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!task)
    return res.status(404).json({ message: "Task not found or unauthorized" });
  res.status(200).json({ message: "Task deleted successfully" });
});
