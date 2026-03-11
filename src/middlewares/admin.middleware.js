export const adminMiddleware = (req, res, next) => {
  const key = req.headers["admin-key"];

  if (key === process.env.ADMIN_KEY) {
    next();
  } else {
    res.status(403).json({
      message: "Unauthorized access!",
    });
  }
};
