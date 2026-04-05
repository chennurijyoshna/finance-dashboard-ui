import { AppProvider } from "./context/appContext"
import Dashboard from "./pages/dashboard"
import "./components/charts/chartSetup"


function App() {

  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  )
}

export default App;
