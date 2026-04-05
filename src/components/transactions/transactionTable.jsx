import { useContext, useState } from "react";
import { AppContext } from "../../context/appContext";

const TransactionTable = () => {
  const { transactions, setTransactions, search, role } = useContext(AppContext);
  const [editingId, setEditingId] = useState(null);
  const [sort, setSort] = useState("latest");

  const handleEdit = (id, field, value) => {
    const updated = transactions.map(t =>
      t.id === id ? { ...t, [field]: value } : t
    );
    setTransactions(updated);
  };

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "amount") {
    filtered.sort((a, b) => b.amount - a.amount);
  }

  if (filtered.length === 0) {
    return <div className="p-5 text-center">No transactions</div>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border overflow-x-auto">
        <div className="flex justify-between mb-3">
         <h2 className="font-semibold flex justify-content-center">Transactions</h2>

         <select className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700" onChange={(e) => setSort(e.target.value)}>
           <option value="latest">Latest</option>
           <option value="amount">Sort by Amount</option>
         </select>
       </div>
      <table className="w-full">
        <thead>
          <tr>
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Type</th>
            {role === "admin" && <th className="p-3 text-left">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map(t => (
            <tr key={t.id} className="border-t hover:bg-gray-50 dark:hover:bg-gray-700">
              <td className="p-3">
                {editingId === t.id ? (
                  <input
                    value={t.date}
                    onChange={e => handleEdit(t.id, "date", e.target.value)}
                    className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700"
                  />
                ) : t.date}
              </td>

              <td className="p-3">
                {editingId === t.id ? (
                  <input
                    value={t.category}
                    onChange={e => handleEdit(t.id, "category", e.target.value)}
                    className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700"
                  />
                ) : t.category}
              </td>

              <td className="p-3 font-medium">
                {editingId === t.id ? (
                  <input
                    type="number"
                    value={t.amount}
                    onChange={e => handleEdit(t.id, "amount", Number(e.target.value))}
                    className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700"
                  />
                ) : `₹${t.amount}`}
              </td>

              <td className="p-3">{t.type}</td>

              {role === "admin" && (
                <td className="p-3">
                  {editingId === t.id ? (
                    <button onClick={() => setEditingId(null)}>Save</button>
                  ) : (
                    <button onClick={() => setEditingId(t.id)}>Edit</button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;