import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const router = express.Router();

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(req.body.password, salt);

    const newUser = new User({
      email: req.body.email,
      password: hashedPass,
      admissionId: req.body.admissionId,
      employeeId: req.body.employeeId,
      isAdmin: req.body.isAdmin || false,
    });

    const savedUser = await newUser.save();
    res.status(200).json(savedUser);

  } catch (err) {
    console.log(err);
    res.status(500).json("Registration failed");
  }
});


/* ================= LOGIN ================= */
router.post("/signin", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).json("User not found");
    }

    const validPass = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!validPass) {
      return res.status(400).json("Wrong Password");
    }

    res.status(200).json(user);

  } catch (err) {
    console.log(err);
    res.status(500).json("Login failed");
  }
});

export default router;