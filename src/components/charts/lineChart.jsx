import { Line } from "react-chartjs-2";

const LineChart = ({ transactions }) => {
  let balance = 0;

  const dataPoints = transactions.map(t => {
    balance += t.type === "income" ? t.amount : -t.amount;
    return balance;
  });

  const data = {
    labels: transactions.map(t => t.date),
    datasets: [{ label: "Balance", data: dataPoints, borderColor: "#4F46E5" }],
  };

  return <Line data={data} />;
};

export default LineChart;