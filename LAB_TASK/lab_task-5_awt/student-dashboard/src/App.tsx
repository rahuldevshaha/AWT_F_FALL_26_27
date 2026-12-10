import DashboardHeader from "./components/DashboardHeader.tsx";
import Home from "./pages/Home.tsx";
import '../src/assets/css/App.css'
import Footer from "./components/Footer.tsx";

function App() {

  return (
      <div className="myApp" id="home">
          <DashboardHeader></DashboardHeader>
          <Home></Home>
          <Footer></Footer>
      </div>
  )
}

export default App