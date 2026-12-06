import Navbar from "./components/Navbar.tsx";
import Home from "./pages/Home.tsx";

function App() {

  return (
      <div className="myApp" id="home">
          <Navbar></Navbar>
          <Home></Home>
      </div>
  )
}

export default App