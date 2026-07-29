import express from "express"; // Import the Express framework
import cors from "cors"; // Import the CORS middleware to handle cross-origin requests

const app = express(); // Create an instance of the Express application

// Middleware
app.use(express.json()); // Middleware to parse incoming JSON requests
app.use(cors()); // Middleware to enable CORS (Cross-Origin Resource Sharing)

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

// Optional test route
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

export default app;
