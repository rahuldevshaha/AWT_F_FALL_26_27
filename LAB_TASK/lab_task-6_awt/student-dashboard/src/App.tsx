import DashboardHeader from "./components/DashboardHeader.tsx";
import Home from "./pages/Home.tsx";
import '../src/assets/css/App.css'
import Footer from "./components/Footer.tsx";

import { useEffect, useState } from "react"
import { stuArr } from "./pages/Home"
import type { Student } from "./pages/Home"

function App() {

    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {

        const timer = setTimeout(() => {
            setStudents(stuArr)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)

    }, [])

  return (
      <div className="myApp" id="home">
          <DashboardHeader></DashboardHeader>
          {
              (loading) ? (
                  <div className="mySpinner"></div>
              ) : (
                  <Home students={students}></Home>
              )
          }
          <Footer></Footer>
      </div>
  )
}

export default App