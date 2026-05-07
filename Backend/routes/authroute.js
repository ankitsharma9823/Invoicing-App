const express = require("express")
const router = express.Router()
const authcontroller = require("../controller/authController");

router.route("/register").post(authcontroller.Register)
router.route("/login").post(authcontroller.Login)
router.route("/forgot-password").post(authcontroller.ForgotPassword)
router.route("/verify-otp").post(authcontroller.VerifyOTP)
router.route("/reset-password").post(authcontroller.ResetPassword)

module.exports = router;