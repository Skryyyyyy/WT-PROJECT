const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET ||
        "your_super_secret_jwt_key_change_this_in_production"
    );
    // Support both userId and id fields
    const userId = decoded.userId || decoded.id;
    req.userId = userId;
    req.userEmail = decoded.email;
    req.user = { id: userId, email: decoded.email };
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

const protect = authMiddleware;

module.exports = { authMiddleware, protect };
