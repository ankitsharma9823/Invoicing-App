const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("AUTH HEADER:", authHeader); //  DEBUG

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ msg: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id || decoded._id || decoded.userId;

    console.log("FINAL USER ID:", req.user); //  MUST NOT BE undefined

    if (!req.user) {
      return res.status(401).json({ msg: "User ID not found in token" });
    }

    next();
  } catch (error) {
    console.log("AUTH ERROR:", error.message);
    return res.status(401).json({ msg: "Token failed" });
  }
};

module.exports = protect;