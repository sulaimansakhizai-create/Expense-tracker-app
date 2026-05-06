import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
    title: String,
    amount: Number,
    category: String,
    userId: String
});

export default mongoose.model("Expense", expenseSchema);