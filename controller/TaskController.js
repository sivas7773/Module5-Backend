const Task = require("../model/TaskModel");

//crud

const createTask = async (req, res) => {
  const { Task, AssignedTo, status } = req.body;
  try {
    if (!Task || !AssignedTo || !status) {
      return res.status(400).json({ message: "Pls enter mandatory fields" });
    }
    const newTask = new Task({ Task, AssignedTo, status });
    await newTask.save();
    res.status(201).json({ message: "Task added" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

//Get all records

const getTasks = async (req, res) => {
  try {
    const AllTasks = await Task.find();
    res.status(200).json(AllTasks);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

const updateTasks = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({ message: "Task Updated", updatedTask });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(202).json({ message: "Task Deleted" });
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
module.exports = {
  createTask,
  getTasks,
  updateTasks,
  deleteTask,
};
