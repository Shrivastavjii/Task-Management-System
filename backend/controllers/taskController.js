// backend/controllers/taskController.js
const Task = require('../models/Task');

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res) => {
  const { title, description, dueDate, priority } = req.body;
  const task = new Task({
    title,
    description,
    dueDate,
    priority,
    user: req.user._id,
  });
  const createdTask = await task.save();
  res.status(201).json(createdTask);
};

// @desc    Get logged in user's tasks with pagination
// @route   GET /api/tasks
const getTasks = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(limit);
    const totalTasks = await Task.countDocuments({ user: req.user._id });

    res.json({
        tasks,
        page,
        pages: Math.ceil(totalTasks / limit),
        total: totalTasks
    });
};


// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task && task.user.toString() === req.user._id.toString()) {
    res.json(task);
  } else {
    res.status(404).json({ message: 'Task not found or not authorized' });
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
  const { title, description, dueDate, status, priority } = req.body;
  const task = await Task.findById(req.params.id);

  if (task && task.user.toString() === req.user._id.toString()) {
    task.title = title || task.title;
    task.description = description || task.description;
    task.dueDate = dueDate || task.dueDate;
    task.status = status || task.status;
    task.priority = priority || task.priority;
    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: 'Task not found or not authorized' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task && task.user.toString() === req.user._id.toString()) {
    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } else {
    res.status(404).json({ message: 'Task not found or not authorized' });
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };