const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

// MySQL Connection
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Test Database
async function testDB() {
  try {
    const connection = await db.getConnection();

    console.log("MySQL Connected Successfully!");

    connection.release();
  } catch (error) {
    console.log("Database Error:", error.message);
  }
}

testDB();

// REGISTER USER
app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Please enter username and password",
      });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert into MySQL
    const sql = `
            INSERT INTO users (username, password)
            VALUES (?, ?)
        `;

    const [result] = await db.execute(sql, [username, hashedPassword]);

    res.status(201).json({
      message: "User registered successfully!",
      userId: result.insertId,
    });
  } catch (error) {
    console.log(error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    res.status(500).json({
      message: "Registration failed",
    });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
