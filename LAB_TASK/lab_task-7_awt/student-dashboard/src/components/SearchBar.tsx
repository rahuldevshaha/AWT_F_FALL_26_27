import { useContext } from "react"
import { StudentContext } from "../store/StudentContext"

export default function SearchBar() {

    let { query, setQuery } = useContext(StudentContext)

    return (
        <div className="mySearchBar">
            <input
                className="search-box"
                type="text"
                placeholder="Search by Name or Major"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            ></input>
        </div>
    )
}