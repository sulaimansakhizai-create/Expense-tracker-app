import express from "express";
import bcrypt from "bcryptjs";
import passport from "passport";
import User from "../models/User.js";

const router = express.Router();

// Register
router.get("/register", (req, res) => res.render("register"));

router.post("/register", async (req, res) => {
    const hash = await bcrypt.hash(req.body.password, 10);

    await User.create({
        username: req.body.username,
        password: hash
    });

    res.redirect("/login");
});

// Login
router.get("/login", (req, res) => res.render("login"));

router.post("/login",
    passport.authenticate("local", {
        successRedirect: "/expenses",
        failureRedirect: "/login"
    })
);

// Logout
router.get("/logout", (req, res) => {
    req.logout(() => res.redirect("/login"));
});

export default router;