import type { Student } from "../pages/Home"
import CourseTag from "./CourseTag"
import StatBadge from "./StatBadge"


interface StudentCardProps {
    obj: Student
}

export default function StudentCard({ obj }: StudentCardProps) {

    return (
        <div className="myStudentCard">

            <img className="myAvatar" width="80px" src={obj.avatar} alt={obj.name}></img>

            <p>Name: {obj.name}</p>
            <p>ID: {obj.id}</p>
            <p>Major: {obj.major}</p>
            <StatBadge label="GPA" value={obj.gpa.toFixed(2)}></StatBadge>

            <p className={(obj.gpa >= 3.50) ? "excellent" : "regular"}>
                Status: {
                (obj.gpa >= 3.50) ? ("Excellent") : ("Regular")
            }
            </p>

            <h3>Courses:</h3>

            <div className="myCourseList">
                {
                    obj.courses.map((course, index) => (
                        <CourseTag
                            key={index}
                            courseName={course}
                            color={(course === "AWT") ? "#1e3a8a" : "#475569"}
                        ></CourseTag>
                    ))
                }
            </div>

        </div>
    )
}