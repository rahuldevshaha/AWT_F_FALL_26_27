import type { Student } from "../pages/Home"

interface StudentCardProps {
    obj: Student
}

export default function StudentCard({ obj }: StudentCardProps) {

    return (
        <div className="myStudentCard">
            <p>Name: {obj.name}</p>
            <p>ID: {obj.id}</p>
            <p>CGPA: {obj.cgpa}</p>
        </div>
    )
}