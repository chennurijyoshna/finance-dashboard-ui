const InsightsPanel = ({ transactions }) => {
  const map = {};
  let total = 0;

  transactions.forEach(t => {
    if (t.type === "expense") {
      map[t.category] = (map[t.category] || 0) + t.amount;
      total += t.amount;
    }
  });

  const highest = Object.keys(map).reduce((a, b) =>
    map[a] > map[b] ? a : b
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border">
      <h2 className="font-semibold mb-2">Insights</h2>

      <p>Top category: {highest}</p>
      <p>Total expenses: ₹{total}</p>
    </div>
  );
};

export default InsightsPanel;