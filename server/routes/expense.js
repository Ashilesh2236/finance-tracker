const express = require("express");
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

const router = express.Router();

// Add expense/income
router.post("/", auth, async (req, res) => {
  try {
    const { title, amount, category, type, date } = req.body;

    if (!title || !amount || !category || !type) {
      return res.status(400).json({
        success: false,
        message: "Title, amount, category and type are required"
      });
    }

    const expense = await Expense.create({
      user: req.user.id,
      title,
      amount,
      category,
      type,
      date
    });

    return res.status(201).json({
      success: true,
      message: "Transaction added successfully",
      data: expense
    });
  } catch (error) {
    console.error("Add expense error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while adding transaction"
    });
  }
});

// Get all user expenses/income
router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({
      date: -1
    });

    return res.status(200).json(expenses);
  } catch (error) {
    console.error("Get expenses error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching transactions"
    });
  }
});

// Get single expense
router.get("/:id", auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found"
      });
    }

    return res.status(200).json(expense);
  } catch (error) {
    console.error("Get single expense error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching transaction"
    });
  }
});

// Update expense
router.put("/:id", auth, async (req, res) => {
  try {
    const { title, amount, category, type, date } = req.body;

    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found"
      });
    }

    expense.title = title ?? expense.title;
    expense.amount = amount ?? expense.amount;
    expense.category = category ?? expense.category;
    expense.type = type ?? expense.type;
    expense.date = date ?? expense.date;

    const updatedExpense = await expense.save();

    return res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: updatedExpense
    });
  } catch (error) {
    console.error("Update expense error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating transaction"
    });
  }
});

// Delete expense
router.delete("/:id", auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found"
      });
    }

    await Expense.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Transaction deleted successfully"
    });
  } catch (error) {
    console.error("Delete expense error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting transaction"
    });
  }
});

module.exports = router;