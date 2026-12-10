import { useContext } from "react"
import { ThemeContext } from "../store/ThemeContext"

import { StudentContext } from "../store/StudentContext"





export default function DashboardHeader() {
    let { theme, toggleTheme } = useContext(ThemeContext)


    let { favoriteIds } = useContext(StudentContext)




    return (
        <header className="myHeader">

            <div className="section-1">
                <h2>Student Dashboard</h2>
                <p>Manage Students and Academic Information</p>
                <p>Total Favorites: {favoriteIds.length}</p>
                <nav className="myNavbar">
                <a href="#home"> Home </a>
                    <a href="#students"> Students </a>
                    <a href="#courses"> Courses </a>
                </nav>

            </div>
            <div className="section-2">
                <button className="myThemeButton" onClick={toggleTheme}>
                    {(theme === "light") ? "Dark Mode" : "Light Mode"}
                </button>
            </div>

        </header>
    )
}