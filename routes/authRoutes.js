const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const authConfig = require("../config/authConfig");

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validate request body
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  // Check credentials
  if (
    username !== authConfig.ADMIN_USERNAME ||
    password !== authConfig.ADMIN_PASSWORD
  ) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Create token
  const token = jwt.sign(
    {
      username: authConfig.ADMIN_USERNAME,
      role: "admin",
    },
    authConfig.JWT_SECRET,
    { expiresIn: "7d" },
  );

  // Success response
  res.status(200).json({
    message: "Login successful",
    token,
  });
});

module.exports = router;
