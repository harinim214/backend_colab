const roleMiddleware = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      // Check if user exists (authMiddleware must run first)
      if (!req.user || !req.user.role) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized access",
        });
      }

      // Check if role is allowed
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access denied. Insufficient permissions.",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Role verification failed",
      });
    }
  };
};

export default roleMiddleware;