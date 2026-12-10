import { createContext, useState, useEffect } from "react"
import type { ReactNode } from "react"
import type { Student } from "../pages/Home"
import { stuArr } from "../pages/Home"


interface StudentContextData {
    students: Student[],
    setStudents: (value: Student[]) => void,
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sort: string,
    setSort: (value: string) => void,
    favoriteIds: string[],
    updateFavorite: (id: string, isFavorite: boolean) => void
}

export const StudentContext = createContext<StudentContextData>({
    students: [],
    setStudents: () => {},
    loading: true,
    query: "",
    setQuery: () => {},
    sort: "default",
    setSort: () => {},
    favoriteIds: [],
    updateFavorite: () => {}
})

interface StudentProviderProps {
    children: ReactNode
}

export default function StudentProvider({ children }: StudentProviderProps) {

    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sort, setSort] = useState<string>("default")
    let [favoriteIds, setFavoriteIds] = useState<string[]>([])

    useEffect(() => {

        const timer = setTimeout(() => {
            setStudents(stuArr)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)

    }, [])

    function updateFavorite(id: string, isFavorite: boolean) {
        if (isFavorite) {
            setFavoriteIds((ids) => [...ids, id])
        }
        else {
            setFavoriteIds((ids) => ids.filter((i) => i !== id))
        }
    }

    return (
        <StudentContext.Provider value={{
            students,
            setStudents,
            loading,
            query,
            setQuery,
            sort,
            setSort,
            favoriteIds,
            updateFavorite
        }}>
            {children}
        </StudentContext.Provider>
    )
}