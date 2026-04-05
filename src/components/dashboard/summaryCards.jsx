const SummaryCards = ({ transactions }) => {
  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);
  const balance = income - expenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card title="Balance" value={balance} color="text-indigo-600" />
      <Card title="Income" value={income} color="text-green-600" />
      <Card title="Expenses" value={expenses} color="text-red-500" />
    </div>
  );
};

const Card = ({ title, value, color }) => (
  <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border">
    <p className="text-sm text-gray-500 dark:text-white">{title}</p>
    <p className={`text-2xl font-bold mt-2 ${color}`}>₹{value}</p>
  </div>
);

export default SummaryCards;