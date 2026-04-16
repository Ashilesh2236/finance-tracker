import API from "../services/api";

function ExpenseList({ expenses, onDeleteSuccess }) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this transaction?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/expenses/${id}`);
      if (onDeleteSuccess) {
        onDeleteSuccess();
      }
    } catch (error) {
      alert("Failed to delete expense");
    }
  };

  return (
    <div className="list-card">
      <h3>Recent Transactions</h3>

      {expenses.length === 0 ? (
        <p className="empty-text">No transactions found</p>
      ) : (
        expenses.map((expense) => (
          <div className="expense-item" key={expense._id}>
            <div className="expense-info">
              <span className="expense-title">{expense.title}</span>
              <span className="expense-meta">
                {expense.category} • {new Date(expense.date).toLocaleDateString()}
              </span>
            </div>

            <div className="expense-actions">
              <span className={`expense-amount ${expense.type}`}>
                {expense.type === "expense" ? "-" : "+"}₹{expense.amount}
              </span>

              <button
                className="delete-btn"
                onClick={() => handleDelete(expense._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;