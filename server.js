const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend server is working!");
});

// Hello API
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hello from the backend!",
    status: "success",
  });
});

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Database query failed",
    });
  }
});

// Create a user
app.post("/api/users", async (req, res) => {
  const { name, email } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create user",
    });
  }
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});

