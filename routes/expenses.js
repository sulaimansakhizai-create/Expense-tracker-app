import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

// Auth middleware
function isAuth(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
}

// UI Routes

router.get("/", isAuth, async (req, res) => {
    const expenses = await Expense.find({ userId: req.user.id });
    res.render("index", { expenses });
});

router.post("/", isAuth, async (req, res) => {
    await Expense.create({
        title: req.body.title,
        amount: req.body.amount,
        category: req.body.category,
        userId: req.user.id
    });
    res.redirect("/expenses");
});

router.get("/edit/:id", isAuth, async (req, res) => {
    const expense = await Expense.findById(req.params.id);
    res.render("edit", { expense });
});

router.put("/:id", isAuth, async (req, res) => {
    await Expense.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/expenses");
});

router.delete("/:id", isAuth, async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.redirect("/expenses");
});


// REST API

router.get("/api/resource", async (req, res) => {
    res.json(await Expense.find());
});

router.get("/api/resource/:id", async (req, res) => {
    res.json(await Expense.findById(req.params.id));
});

router.post("/api/resource", async (req, res) => {
    res.json(await Expense.create(req.body));
});

router.put("/api/resource/:id", async (req, res) => {
    res.json(await Expense.findByIdAndUpdate(req.params.id, req.body));
});

router.delete("/api/resource/:id", async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

export default router;