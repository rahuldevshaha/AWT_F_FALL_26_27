
interface DashboardHeaderProps {
    favoriteCount: number
}

export default function DashboardHeader({ favoriteCount }: DashboardHeaderProps) {
    return (
        <header className="myHeader">

            <h2>Student Dashboard</h2>
            <p>Manage Students and Academic Information</p>
            <p>Total Favorites: {favoriteCount}</p>
            <nav className="myNavbar">
                <a href="#home"> Home </a>
                <a href="#students"> Students </a>
                <a href="#courses"> Courses </a>
            </nav>

        </header>
    )
}