import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Reports() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.log("Error fetching reports data:", error);
    }
  };

  const today = new Date();

  const startOfWeek = new Date(today);
  startOfWeek.setHours(0, 0, 0, 0);
  startOfWeek.setDate(today.getDate() - today.getDay());

  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const totalIncome = expenses
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = expenses
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = totalIncome - totalExpense;

  const weeklyExpense = expenses
    .filter(
      (item) =>
        item.type === "expense" &&
        new Date(item.date) >= startOfWeek
    )
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlyExpense = expenses
    .filter(
      (item) =>
        item.type === "expense" &&
        new Date(item.date) >= startOfMonth
    )
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const categorySummary = expenses
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      const category = item.category || "Other";
      acc[category] = (acc[category] || 0) + Number(item.amount);
      return acc;
    }, {});

  return (
    <div>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>📊 Reports</h2>
          <p>View your financial summary and spending insights.</p>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <h4>Total Income</h4>
            <p>₹{totalIncome}</p>
          </div>

          <div className="summary-card">
            <h4>Total Expense</h4>
            <p>₹{totalExpense}</p>
          </div>

          <div className="summary-card">
            <h4>Balance</h4>
            <p>₹{balance}</p>
          </div>

          <div className="summary-card">
            <h4>This Week Expense</h4>
            <p>₹{weeklyExpense}</p>
          </div>

          <div className="summary-card">
            <h4>This Month Expense</h4>
            <p>₹{monthlyExpense}</p>
          </div>

          <div className="summary-card">
            <h4>Total Transactions</h4>
            <p>{expenses.length}</p>
          </div>
        </div>

        <div className="list-card">
          <h3>Category-wise Expense Summary</h3>

          {Object.keys(categorySummary).length === 0 ? (
            <p className="empty-text">No expense data found</p>
          ) : (
            Object.entries(categorySummary).map(([category, amount]) => (
              <div className="expense-item" key={category}>
                <div className="expense-info">
                  <span className="expense-title">{category}</span>
                  <span className="expense-meta">Category Total</span>
                </div>

                <div className="expense-actions">
                  <span className="expense-amount expense">₹{amount}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;