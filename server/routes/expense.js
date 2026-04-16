const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense.js");
const auth = require("../middleware/auth.js");

// Add expense/income
router.post("/", auth, async (req, res) => {
  try {
    const { title, amount, category, type, date } = req.body;

    if (!title || !amount || !category || !type) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    const newExpense = new Expense({
      user: req.user.id,
      title,
      amount,
      category,
      type,
      date
    });

    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all expenses/income for logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete only own expense
router.delete("/:id", auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found or unauthorized" });
    }

    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;