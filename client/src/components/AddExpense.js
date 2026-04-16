import { useState } from "react";
import API from "../services/api";

function AddExpense({ onExpenseAdded }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    type: "expense"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/expenses", form);

      setForm({
        title: "",
        amount: "",
        category: "",
        type: "expense"
      });

      if (onExpenseAdded) {
        onExpenseAdded();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add expense");
    }
  };

  return (
    <div className="form-card">
      <h3>Add Transaction</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="title"
            placeholder="Enter title"
            value={form.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <input
            type="number"
            name="amount"
            placeholder="Enter amount"
            value={form.amount}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            name="category"
            placeholder="Enter category"
            value={form.category}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <button className="btn" type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default AddExpense;