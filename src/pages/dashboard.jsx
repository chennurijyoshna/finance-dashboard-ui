import { useContext } from "react";
import { AppContext } from "../context/appContext";

import "../components/charts/chartSetup";

import SummaryCards from "../components/dashboard/summaryCards";
import LineChart from "../components/charts/lineChart";
import PieChart from "../components/charts/pieChart";
import TransactionTable from "../components/transactions/transactionTable";
import InsightsPanel from "../components/insights/insightsPanel";
import AddTransactionForm from "../components/transactions/addTransactionForm";

const Dashboard = () => {
  const {
    transactions,
    role,
    setRole,
    setSearch,
    darkMode,
    setDarkMode,
  } = useContext(AppContext);

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">

        {/* SIDEBAR */}
        <aside className="w-64 hidden md:flex flex-col bg-white dark:bg-gray-800 border-r dark:border-gray-700 p-5">
          <h2 className="text-xl font-bold mb-6">Fintech</h2>

          <nav className="space-y-3">
            <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900">
              Dashboard
            </div>
            <div className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
              Transactions
            </div>
            <div className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer">
              Insights
            </div>
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* STICKY HEADER */}
          <header className="sticky top-0 z-50 bg-gray-100 dark:bg-gray-900 border-b dark:border-gray-700 p-4 flex justify-between items-center">
            
            <h1 className="text-xl font-semibold">
              Finance Dashboard
            </h1>

            <div className="flex gap-3 items-center">

              <select
                className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:border-gray-700"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="viewer">Viewer</option>
                <option value="admin">Admin</option>
              </select>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700"
              >
                {darkMode ? "Light" : "Dark"}
              </button>

            </div>
          </header>

          {/* SCROLLABLE CONTENT */}
          <main className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">

            {/* SEARCH */}
            <input
              className="w-full md:w-1/3 p-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
              placeholder="Search transactions..."
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* SUMMARY */}
            <SummaryCards transactions={transactions} />

            {/* CHARTS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border dark:border-gray-700">
                <h2 className="font-semibold mb-3">Balance Trend</h2>
                <div className="h-64">
                  <LineChart transactions={transactions} />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border dark:border-gray-700">
                <h2 className="font-semibold mb-3">Spending Breakdown</h2>
                <div className="h-64 flex items-center justify-center">
                  <PieChart transactions={transactions} />
                </div>
              </div>

            </div>

            {/* ADMIN */}
            {role === "admin" && <AddTransactionForm />}

            {/* TABLE */}
            <TransactionTable />

            {/* INSIGHTS */}
            <InsightsPanel transactions={transactions} />

          </main>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;