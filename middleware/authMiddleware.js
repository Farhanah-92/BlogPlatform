const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
      return res.status(401).json({
        message: "Access Denied. No Token Provided"
      });
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const verified = jwt.verify(token, "blogplatform123");

    req.user = verified;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token"
    });
  }
};

module.exports = authMiddleware;