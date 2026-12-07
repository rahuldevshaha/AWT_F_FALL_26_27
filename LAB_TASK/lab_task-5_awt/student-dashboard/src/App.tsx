import DashboardHeader from "./components/DashboardHeader.tsx";
import Home from "./pages/Home.tsx";
import '../src/assets/css/App.css'

function App() {

  return (
      <div className="myApp" id="home">
          <DashboardHeader></DashboardHeader>
          <Home></Home>
      </div>
  )
}

export default App