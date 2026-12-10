import DashboardHeader from "./components/DashboardHeader.tsx";
import Home from "./pages/Home.tsx";
import '../src/assets/css/App.css'
import Footer from "./components/Footer.tsx";
import SearchBar from "./components/SearchBar"
import { useEffect, useState } from "react"
import { stuArr } from "./pages/Home"
import type { Student } from "./pages/Home"
import SortControls from "./components/SortControls"
import { useContext } from "react"
import { ThemeContext } from "./store/ThemeContext"



function App() {

    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [favoriteIds, setFavoriteIds] = useState<string[]>([])
    let [sort, setSort] = useState<string>("default")


    let { theme } = useContext(ThemeContext)
    useEffect(() => {

        const timer = setTimeout(() => {
            setStudents(stuArr)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)

    }, [])



    let filteredStudents = students.filter((stu) =>
        stu.name.toLowerCase().includes(query.toLowerCase()) ||
        stu.major.toLowerCase().includes(query.toLowerCase())
    )


    useEffect(() => {

        document.title = `Dashboard — ${filteredStudents.length} Students`

    }, [filteredStudents.length])


    function updateFavorite(id: string, isFavorite: boolean) {
        if (isFavorite) {
            setFavoriteIds((ids) => [...ids, id])
        }
        else {
            setFavoriteIds((ids) => ids.filter((i) => i !== id))
        }
    }


    let sortedStudents = [...filteredStudents]

    if (sort === "name") {
        sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (sort === "gpa") {
        sortedStudents.sort((a, b) => b.gpa - a.gpa)
    }



  return (
      <div className={`myApp ${theme}`} id="home">
          <DashboardHeader favoriteCount={favoriteIds.length}></DashboardHeader>

          {
              (loading) ? (
                  <div className="mySpinner"></div>
              ) : (
                  <>
                      <SearchBar
                          query={query}
                          setQuery={setQuery}
                      ></SearchBar>

                      <SortControls setSort={setSort}></SortControls>

                      <Home
                          students={sortedStudents}
                          favoriteIds={favoriteIds}
                          updateFavorite={updateFavorite}
                      ></Home>
                  </>
              )
          }
          <Footer></Footer>
      </div>
  )
}

export default App