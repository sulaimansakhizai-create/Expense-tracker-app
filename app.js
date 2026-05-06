import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import passport from "passport";
import methodOverride from "method-override";

import passportConfig from "./config/passport.js";
import authRoutes from "./routes/auth.js";
import expenseRoutes from "./routes/expenses.js";

const app = express();

// Init passport config
passportConfig(passport);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

app.set("view engine", "ejs");

// Session
app.use(session({
    secret: "secret",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
    if (req.isAuthenticated()) {
        return res.redirect("/expenses");
    }
    res.redirect("/login");
});

// MongoDB
mongoose.connect("mongodb://localhost:27017/expenseDB")
    .then(() => console.log("MongoDB Connected"));

// Routes
app.use("/", authRoutes);
app.use("/expenses", expenseRoutes);

app.listen(3000, () => console.log("Server running"));