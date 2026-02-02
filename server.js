 const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static("public"));

// Login API
app.post("/login", (req, res) => {
  console.log(req.body); // DEBUG

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, result) => {
    if (err) {
      res.send("Database error");
    } else if (result.length > 0) {
      res.send("Login successful");
    } else {
      res.send("Invalid email or password");
    }
  });
});

// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
