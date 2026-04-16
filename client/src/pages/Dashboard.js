import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import AddExpense from "../components/AddExpense";
import ExpenseList from "../components/ExpenseList";
import API from "../services/api";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const income = expenses
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = expenses
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expense;

  const today = new Date();

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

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

  return (
    <div>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Finance Dashboard</h2>
          <p>Track your spending with smart insights.</p>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <h4>Total Balance</h4>
            <p>₹{balance}</p>
          </div>

          <div className="summary-card">
            <h4>Total Income</h4>
            <p>₹{income}</p>
          </div>

          <div className="summary-card">
            <h4>Total Expense</h4>
            <p>₹{expense}</p>
          </div>

          <div className="summary-card">
            <h4>This Week</h4>
            <p>₹{weeklyExpense}</p>
          </div>

          <div className="summary-card">
            <h4>This Month</h4>
            <p>₹{monthlyExpense}</p>
          </div>

          <div className="summary-card">
            <h4>Total Transactions</h4>
            <p>{expenses.length}</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <AddExpense onExpenseAdded={fetchExpenses} />
          <ExpenseList expenses={expenses} onDeleteSuccess={fetchExpenses} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;