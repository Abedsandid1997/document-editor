// middleware/auth.js
import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.cookies.token; // read cookie

  if (!token) {
    req.isAuth = false;
    return next();
  }
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    req.isAuth = true;

    next();
  } catch (err) {
    req.isAuth = false;
    return next();
  }
};
