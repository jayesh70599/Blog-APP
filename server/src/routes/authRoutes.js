import express from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { validateRegister, validateLogin } from "../validators/authValidators.js";

const router = express.Router();

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const errors = validateRegister(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation error", details: errors });
    }

    const { username, email, password } = req.body;

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      return res.status(400).json({
        message: "User already exists",
        details: null
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = await User.create({ username, email, password: hashed });

    return res.status(201).json({
      message: "User registered",
      details: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        },
        token: generateToken(user._id)
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;
    const errors = validateLogin({ emailOrUsername, password });
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation error", details: errors });
    }

    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }]
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials", details: null });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials", details: null });
    }

    return res.json({
      message: "Login successful",
      details: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        },
        token: generateToken(user._id)
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", details: err.message });
  }
});

export default router;
