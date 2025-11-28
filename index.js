import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";       // لاحظ .js
import taskRoutes from "./routes/tasks.js";  // لاحظ .js

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
