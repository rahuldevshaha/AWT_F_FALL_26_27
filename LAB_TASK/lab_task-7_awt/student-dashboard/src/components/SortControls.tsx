import { useContext } from "react"
import { StudentContext } from "../store/StudentContext"

export default function SortControls() {

    let { setSort } = useContext(StudentContext)

    return (
        <div className="mySortControls">

            <button onClick={() => setSort("name")}>
                Name (A-Z)
            </button>

            <button onClick={() => setSort("gpa")}>
                GPA (High to Low)
            </button>

            <button onClick={() => setSort("default")}>
                Default Order
            </button>

        </div>
    )
}