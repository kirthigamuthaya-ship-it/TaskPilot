const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect MongoDB
connectDB();

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Management API is running successfully"
    });
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "API route not found"
    });
});

// Error handling middleware
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});