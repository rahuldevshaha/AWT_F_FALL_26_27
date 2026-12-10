interface SortControlsProps {
    setSort: (value: string) => void
}

export default function SortControls({ setSort }: SortControlsProps) {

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