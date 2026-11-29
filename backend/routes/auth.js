const express = require("express");
const router = express.Router();
const User = require("../models/User");

//create a user using :POST "/api/auth". Doesn't require Auth
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
