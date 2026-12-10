import { useContext } from "react"
import { ThemeContext } from "../store/ThemeContext"
interface DashboardHeaderProps {
    favoriteCount: number
}

export default function DashboardHeader({ favoriteCount }: DashboardHeaderProps) {
    let { theme, toggleTheme } = useContext(ThemeContext)

    return (
        <header className="myHeader">

            <div className="section-1">
                <h2>Student Dashboard</h2>
                <p>Manage Students and Academic Information</p>
                <p>Total Favorites: {favoriteCount}</p>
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