const User = require("../models/Auth");
const generateToken = require("../utils/jwt");
const bcrypt = require("bcryptjs");
const { sendOtpEmail } = require("../utils/mailService");

const Register = async (req, res) => {
  try {
    const { email, userName, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist && userExist.isVerified) {
      return res.status(400).json({ msg: "User already registered and verified." });
    }

    const salt = 10;
    const hashPassword = await bcrypt.hash(password, salt);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    let user;
    if (userExist && !userExist.isVerified) {
      userExist.userName = userName;
      userExist.password = hashPassword;
      userExist.otpCode = otp;
      userExist.otpExpiry = otpExpiry;
      user = await userExist.save();
    } else {
      user = await User.create({
        email,
        userName,
        password: hashPassword,
        otpCode: otp,
        otpExpiry: otpExpiry,
      });
    }

    const emailResult = await sendOtpEmail(email, otp);
    if (!emailResult.success) {
      return res.status(500).json({ msg: "Failed to send OTP email" });
    }

    res.status(200).json({ 
      msg: "OTP sent! Please verify your email.", 
      email: user.email 
    });
  } catch (error) {
    res.status(500).json({ msg: "Internal Server Error", error });
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isUser = await User.findOne({ email });
    if (!isUser) {
      return res.status(400).json({ msg: "Invalid Credential" });
    }
    const isMatch = await bcrypt.compare(password, isUser.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid Credential" });
    }
    const token = generateToken(isUser._id);
    res.status(200).json({ msg: "Login Successfully", token });
  } catch (error) {
    res.status(500).json({ msg: "internal Server Error", error });
  }
};

const ForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ msg: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    user.otpCode = otp;
    user.otpExpiry = otpExpiry;
    await user.save();
    const emailResult = await sendOtpEmail(email, otp);
    if (!emailResult.success) {
      return res.status(500).json({ msg: "Failed to send OTP", error: emailResult.error });
    }

    res.status(200).json({ msg: "OTP sent successfully to your email" });
  } catch (error) {
    res.status(500).json({ msg: "internal Server Error", error });
  }
};

const VerifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.otpCode !== otp) {
      return res.status(400).json({ msg: "Invalid OTP" });
    }

    if (user.otpExpiry < new Date()) {
      return res.status(400).json({ msg: "OTP expired" });
    }
    const wasAlreadyVerified = user.isVerified
    user.isVerified = true; 
    user.otpCode = null;
    user.otpExpiry = null;
    if (wasAlreadyVerified) {
      const resetToken = generateToken(user._id);
      user.resetToken = resetToken;
      user.resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();
      
      return res.status(200).json({ 
        msg: "OTP verified. Proceed to reset password.", 
        resetToken // Send token for password reset flow
      });
    }
    await user.save();
    
    res.status(200).json({ 
      msg: "Account verified successfully! Please login." 
    });

  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
};
const ResetPassword = async (req, res) => {
  try {
    const { email, resetToken, newPassword } = req.body;

    if (!email || !resetToken || !newPassword) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ msg: "Password must be at least 6 characters" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    // Check reset token expired
    if (!user.resetTokenExpiry || user.resetTokenExpiry < new Date()) {
      return res.status(400).json({ msg: "Reset token has expired" });
    }

    // Check reset token matches
    if (user.resetToken !== resetToken) {
      return res.status(400).json({ msg: "Invalid reset token" });
    }

    // Hash new password
    const salt = 10;
    const hashPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    user.password = hashPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();

    res.status(200).json({ msg: "Password reset successfully" });
  } catch (error) {
    res.status(500).json({ msg: "internal Server Error", error });
  }
};

module.exports = { Register, Login, ForgotPassword, VerifyOTP, ResetPassword };
