import { useState, useContext } from "react";
import { AppContext } from "../../context/appContext";

const AddTransactionForm = () => {
  const { setTransactions, transactions } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([newTransaction, ...transactions]);

    setForm({ date: "", amount: "", category: "", type: "expense" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border space-y-3"
    >
      <h2 className="font-semibold">Add Transaction</h2>

      <input
        type="date"
        className="w-full border p-2 rounded bg-white dark:bg-gray-800 "
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <input
        type="number"
        placeholder="Amount"
        className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <input
        placeholder="Category"
        className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <select
        className="w-full border p-2 rounded bg-white dark:bg-gray-800"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button className="bg-indigo-600 text-white px-4 py-2 rounded">
        Add
      </button>
    </form>
  );
};

export default AddTransactionForm;