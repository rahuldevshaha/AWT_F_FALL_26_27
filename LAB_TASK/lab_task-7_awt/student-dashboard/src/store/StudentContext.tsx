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
    updateFavorite: (id: string, isFavorite: boolean) => void,
    removeStudent: (id: string) => void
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
    updateFavorite: () => {},
    removeStudent: () => {}
})

interface StudentProviderProps {
    children: ReactNode,
}

export default function StudentProvider({ children }: StudentProviderProps) {

    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sort, setSort] = useState<string>("default")
    let [favoriteIds, setFavoriteIds] = useState<string[]>([])

    useEffect(() => {

        const timer = setTimeout(() => {

            const savedStudents = localStorage.getItem("students")

            if (savedStudents !== null) {
                setStudents(JSON.parse(savedStudents))
            }
            else {
                setStudents(stuArr)
            }

            setLoading(false)

        }, 1500)

        return () => clearTimeout(timer)

    }, [])


    useEffect(() => {

        if (!loading) {
            localStorage.setItem("students", JSON.stringify(students))
        }

    }, [students, loading])

    function updateFavorite(id: string, isFavorite: boolean) {
        if (isFavorite) {
            setFavoriteIds((ids) => [...ids, id])
        }
        else {
            setFavoriteIds((ids) => ids.filter((i) => i !== id))
        }
    }

    function removeStudent(id: string) {

        setStudents(students.filter((stu) => stu.id !== id))

        setFavoriteIds(favoriteIds.filter((i) => i !== id))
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
            updateFavorite,
            removeStudent
        }}>
            {children}
        </StudentContext.Provider>
    )
}