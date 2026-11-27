// Optional authentication for write operations.
// If API_TOKEN is not configured, write routes remain accessible.
function optionalAuth(req, res, next) {
  const expectedToken = process.env.API_TOKEN;
  if (!expectedToken) return next();

  const authHeader = req.headers.authorization || "";
  const suppliedToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : "";

  if (suppliedToken !== expectedToken) {
    return res.status(401).json({ success: false, message: "Unauthorized: valid Bearer token required" });
  }
  next();
}

module.exports = optionalAuth;
