const Task = require("../models/taskModel");

// 1. Create a new task
const createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// 2. Get all tasks with search, filter and sort
const getAllTasks = async (req, res) => {
    try {
        const { status, priority, search, sort } = req.query;

        const filter = {};

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        let sortOption = {};

        if (sort === "latest") {
            sortOption = { createdAt: -1 };
        } else if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        } else if (sort === "dueDate") {
            sortOption = { dueDate: 1 };
        }

        const tasks = await Task.find(filter).sort(sortOption);

        res.status(200).json({
            message: "Tasks retrieved successfully",
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// 3. Get single task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task retrieved successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};


// 4. Update task
const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// 5. Delete task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid task ID"
        });
    }
};


// 6. Task summary / Statistics
const getTaskStats = async (req, res) => {
    try {
        const total = await Task.countDocuments();

        const pending = await Task.countDocuments({
            status: "Pending"
        });

        const inProgress = await Task.countDocuments({
            status: "In Progress"
        });

        const completed = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            total,
            pending,
            inProgress,
            completed
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Export all controller functions
module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
};