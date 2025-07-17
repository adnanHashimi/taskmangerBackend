const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { doHash, doHashValidation } = require("../utils/hashUtils");
const asyncHandler = require("../utils/asyncHandler");

exports.registerUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser)
    return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await doHash(password, 10);
  const newUser = await User.create({ email, password: hashedPassword });
  res.status(201).json({ message: "User registered successfully" });
});

exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user)
    return res.status(401).json({ message: "Invalid email or password" });

  const isMatch = await doHashValidation(password, user.password);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid email or password" });

  const token = jwt.sign(
    {
      user: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );
  res
    .cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })
    .json({
      success: true,
      token,
      message: "Login successful",
    });
});

exports.getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});

exports.logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie("Authorization", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
  });
  res.status(200).json({ message: "Logged out successfully" });
});
