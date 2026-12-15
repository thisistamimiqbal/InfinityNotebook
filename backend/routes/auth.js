const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const { hashPassword } = require("../utils/password");
const jwt = require("jsonwebtoken");

//create a user using :POST "/api/auth". Doesn't require Auth
router.post("/",[
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Enter a valid email address"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return res.status(500).json({ error: "JWT_SECRET is not configured" });
  }

  try {
    const user = new User({
      ...req.body,
      password: await hashPassword(req.body.password),
    });
    await user.save();
    const userResponse = user.toObject();
    delete userResponse.password;
    const authToken = jwt.sign(
      { user: { id: user.id } },
      jwtSecret,
      { expiresIn: "1h" }
    );
    res.status(201).json({ ...userResponse, authToken });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
