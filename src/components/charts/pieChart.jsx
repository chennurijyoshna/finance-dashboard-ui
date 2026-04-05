import { Pie } from "react-chartjs-2";

const PieChart = ({ transactions }) => {
  const map = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      map[t.category] = (map[t.category] || 0) + t.amount;
    }
  });

  const data = {
    labels: Object.keys(map),
    datasets: [{ data: Object.values(map), backgroundColor: ["#6366F1", "#22C55E", "#F59E0B"] }],
  };

  return <Pie data={data} />;
};

export default PieChart;