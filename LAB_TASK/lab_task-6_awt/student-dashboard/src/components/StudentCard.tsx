import type { Student } from "../pages/Home"
import CourseTag from "./CourseTag"
import StatBadge from "./StatBadge"

interface StudentCardProps {
    obj: Student
}

export default function StudentCard({ obj }: StudentCardProps) {



    return (
        <div className="myStudentCard">
            <img className="myAvatar" src={obj.avatar} alt={obj.name}></img>

            <p> <b>Name:</b> {obj.name}</p>
            <p><b>ID:</b> {obj.id}</p>
            <p><b>Major:</b> {obj.major}</p>
            <StatBadge label="GPA" value={obj.gpa.toFixed(2) }></StatBadge>
            <StatBadge label="CREDITS" value={obj.credit }></StatBadge>

            <p className={(obj.gpa >= 3.50) ? "excellent" : "regular"}><b>Status:</b> {(obj.gpa >= 3.50) ? ("Excellent") : ("Regular")}</p>

            <h3>Courses:</h3>
            <div className="myCourseList">
                {
                    obj.courses.map((course, index) => (
                        <CourseTag
                            key={index}
                            courseName={course}
                            color="#5972ee"
                        ></CourseTag>
                    ))
                }
            </div>

        </div>
    )
}