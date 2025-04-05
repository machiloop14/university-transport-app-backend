const jwt = require("jsonwebtoken");
const User = require("../model/user");

const isAuth = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.userId).select("-password");

      if (!req.user) {
        return next({
          statusCode: 401,
          message: "user not found. Authentication failed!",
        });
      }

      next();
    } catch (error) {
      next({ statusCode: 401, message: "Unauthorized. Invalid token" });
    }
  } else {
    return next({ statusCode: 401, message: "no token provided" });
  }
};

module.exports = isAuth;
