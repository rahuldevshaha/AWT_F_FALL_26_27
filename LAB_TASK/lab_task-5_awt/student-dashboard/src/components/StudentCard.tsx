import type { Student } from "../pages/Home"

interface StudentCardProps {
    obj: Student
}

export default function StudentCard({ obj }: StudentCardProps) {

    return (
        <div className="myStudentCard">
            <p>Name: {obj.name}</p>
            <p>ID: {obj.id}</p>
            <p>CGPA: {obj.cgpa.toFixed(2)}</p>
            <p className={(obj.cgpa >= 3.50) ? "excellent" : "regular"}>
            Status: {
                (obj.cgpa >= 3.50) ? ("Excellent") : ("Regular")
            }
            </p>
            <h3>Courses:</h3>

            <ul>
                {
                    obj.courses.map((course, index) => (
                        <li key={index}>{course}</li>
                    ))
                }
            </ul>
        </div>
    )
}