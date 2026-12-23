const mongoose = require("mongoose");

const connectDB = async () => {
    console.log("Checking MongoDB connection...");

    console.log(
        "MongoDB URI loaded:",
        Boolean(process.env.MONGO_URI)
    );

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB; 