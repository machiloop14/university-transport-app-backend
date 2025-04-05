const express = require("express");
const authController = require("../controllers/auth");
const {
  validateLogin,
  validateSignup,
  handleValidationErrors,
} = require("../middlewares/validator");
const router = express.Router();

router.post(
  "/sign-up",
  validateSignup,
  handleValidationErrors,
  authController.signUp
);
router.get("/verify/:token", authController.verifyUser);
router.post(
  "/login",
  validateLogin,
  handleValidationErrors,
  authController.login
);

module.exports = router;
