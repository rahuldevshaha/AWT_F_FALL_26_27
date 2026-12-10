import DashboardHeader from "./components/DashboardHeader.tsx";
import Home from "./pages/Home.tsx";
import '../src/assets/css/App.css'
import Footer from "./components/Footer.tsx";
import SearchBar from "./components/SearchBar"
import { useEffect } from "react"
import SortControls from "./components/SortControls"
import { useContext } from "react"
import { ThemeContext } from "./store/ThemeContext"
import { StudentContext } from "./store/StudentContext"
import AddStudentForm from "./components/AddStudentForm"

function App() {


    let { students, loading, query, sort } = useContext(StudentContext)

    let { theme } = useContext(ThemeContext)



    let filteredStudents = students.filter((stu) =>
        stu.name.toLowerCase().includes(query.toLowerCase()) ||
        stu.major.toLowerCase().includes(query.toLowerCase())
    )


    useEffect(() => {

        document.title = `Dashboard — ${filteredStudents.length} Students`

    }, [filteredStudents.length])




    let sortedStudents = [...filteredStudents]

    if (sort === "name") {
        sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (sort === "gpa") {
        sortedStudents.sort((a, b) => b.gpa - a.gpa)
    }



  return (
      <div className={`myApp ${theme}`} id="home">
          <DashboardHeader></DashboardHeader>

          {
              (loading) ? (
                  <div className="mySpinner"></div>
              ) : (
                  <>
                      <AddStudentForm></AddStudentForm>
                      <SearchBar></SearchBar>

                      <SortControls></SortControls>

                      <Home students={sortedStudents}></Home>
                  </>
              )
          }
          <Footer></Footer>
      </div>
  )
}

export default App