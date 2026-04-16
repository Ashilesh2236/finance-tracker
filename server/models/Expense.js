const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: [true, "Title is required"]
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"]
    },
    category: {
      type: String,
      required: [true, "Category is required"]
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      default: "expense"
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);