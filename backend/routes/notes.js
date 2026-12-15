const express = require("express");
const router = express.Router();
const authenticateUser = require("../utils/authenticate");

router.get("/", authenticateUser, (req, res) => {
  res.json([]);
});

module.exports = router;
