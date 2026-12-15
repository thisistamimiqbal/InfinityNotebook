const jwt = require("jsonwebtoken");

function authenticateUser(req, res, next) {
  const authHeader = req.header("authorization");
  const token =
    req.header("auth-token") ||
    (authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null);

  if (!token) {
    return res.status(401).json({ error: "Authentication token is required" });
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return res.status(500).json({ error: "JWT_SECRET is not configured" });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded.user;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = authenticateUser;
