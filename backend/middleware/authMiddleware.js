const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

const JWT_SECRET =
  process.env.JWT_SECRET || "zerodha_kite_jwt_secret_dev_2026";

/**
 * Verifies the JWT from either the Authorization Bearer header or HTTP-only cookie
 * and attaches the authenticated user document (without password) to req.user.
 */
async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    let token = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.slice(7).trim();
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res
        .status(401)
        .json({ message: "Authentication required. Please log in." });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await UserModel.findById(decoded.id).select("-password");

    if (!user) {
      return res
        .status(401)
        .json({ message: "User session no longer exists." });
    }

    req.user = user;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Invalid or expired session. Please log in again." });
  }
}

module.exports = { requireAuth, JWT_SECRET };
