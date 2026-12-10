import { useState, useContext, useEffect } from "react"

import type { FormEvent } from "react"
import { StudentContext } from "../store/StudentContext"
import type { Student } from "../pages/Home"




type FormErrors = {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string
}

export default function AddStudentForm() {

    let { students, setStudents } = useContext(StudentContext)

    let [name, setName] = useState<string>("")
    let [id, setId] = useState<string>("")
    let [major, setMajor] = useState<string>("")
    let [gpa, setGpa] = useState<string>("")
    let [courses, setCourses] = useState<string>("")

    let [errors, setErrors] = useState<FormErrors>({})

    let [success, setSuccess] = useState<boolean>(false)

    function validateForm(e: FormEvent<HTMLFormElement>) {

        e.preventDefault()

        let newErrors: FormErrors = {}

        if (name.trim() === "") {
            newErrors.name = "Full Name is required"
        }

        if (id.trim() === "") {
            newErrors.id = "Student ID is required"
        }
        else if (!/^[0-9]+$/.test(id)) {
            newErrors.id = "Student ID must be numeric"
        }
        else if (students.some((stu) => stu.id === id)) {
            newErrors.id = "Student ID already exists"
        }

        if (major.trim() === "") {
            newErrors.major = "Major is required"
        }

        if (gpa.trim() === "" || !Number.isFinite(Number(gpa))
            || Number(gpa) < 0 || Number(gpa) > 4) {
            newErrors.gpa = "GPA must be between 0 and 4"
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length === 0) {

            const newStudent: Student = {
                name: name.trim(),
                id: id.trim(),
                major: major.trim(),
                gpa: Number(gpa),
                courses: courses.split(",").map((c) => c.trim()).filter((c) => c !== ""),
                avatar: "/images/av1.jpg",
                credit: 0
            }

            setStudents([...students, newStudent])

            setName("")
            setId("")
            setMajor("")
            setGpa("")
            setCourses("")

            setSuccess(true)
        }

        useEffect(() => {

            if (success) {

                const timer = setTimeout(() => {
                    setSuccess(false)
                }, 3000)

                return () => clearTimeout(timer)
            }

        }, [success, students.length])



    }



    return (
        <div className="myAddStudentForm">

            <h2>Add Student</h2>

            <form onSubmit={validateForm} noValidate>

                <label>Full Name:</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                ></input>
                <span className="myError">{errors.name}</span>

                <label>Student ID:</label>
                <input
                    type="text"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                ></input>
                <span className="myError">{errors.id}</span>

                <label>Major:</label>
                <input
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                ></input>
                <span className="myError">{errors.major}</span>

                <label>GPA:</label>
                <input
                    type="number"
                    step="0.01"
                    value={gpa}
                    onChange={(e) => setGpa(e.target.value)}
                ></input>
                <span className="myError">{errors.gpa}</span>

                <label>Courses:</label>
                <input
                    type="text"
                    placeholder="AWT, Database, Machine Learning"
                    value={courses}
                    onChange={(e) => setCourses(e.target.value)}
                ></input>

                <button type="submit">Add Student</button>
                {
                    (success) ? (
                        <p className="mySuccess">
                            Student added successfully!
                        </p>
                    ) : null
                }

            </form>
        </div>
    )
}