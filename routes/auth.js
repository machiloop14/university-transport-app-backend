const express = require("express");
const authController = require("../controllers/auth");
const router = express.Router();

router.use("/sign-up", authController.signUp);
router.get("/verify/:token", authController.verifyUser);
router.post("/login", authController.login);

module.exports = router;
