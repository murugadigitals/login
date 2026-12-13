
const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MySQL Connection
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// LOGIN ROUTE
app.post("/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        // Find username in database
        const [users] = await db.execute(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );

        // Check user exists
        if (users.length === 0) {

            return res.json({
                success: false,
                message: "User not found. Please Sign Up."
            });

        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            users[0].password
        );

        if (!isMatch) {

            return res.json({
                success: false,
                message: "Incorrect password!"
            });

        }

        res.json({
            success: true,
            message: "Login successful!"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server error"
        });

    }

});


// REGISTER ROUTE
app.post("/register", async (req, res) => {

    try {

        const { username, password } = req.body;

        if (!username || !password) {

            return res.status(400).json({
                success: false,
                message: "Enter username and password"
            });

        }

        if (password.length < 8) {

            return res.status(400).json({
                success: false,
                message: "Password must have at least 8 characters"
            });

        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Insert into database
        await db.execute(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            [username, hashedPassword]
        );

        res.json({
            success: true,
            message: "Account created successfully! Please Login."
        });

    } catch (error) {

        console.log(error);

        if (error.code === "ER_DUP_ENTRY") {

            return res.status(409).json({
                success: false,
                message: "Username already exists!"
            });

        }

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });

    }

});


// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
