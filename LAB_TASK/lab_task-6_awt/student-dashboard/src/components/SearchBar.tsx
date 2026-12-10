interface SearchBarProps {
    query: string,
    setQuery: (value: string) => void
}

export default function SearchBar({ query, setQuery }: SearchBarProps) {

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