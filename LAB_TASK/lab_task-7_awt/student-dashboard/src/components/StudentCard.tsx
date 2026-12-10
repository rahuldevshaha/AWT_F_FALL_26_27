import type { Student } from "../pages/Home"
import CourseTag from "./CourseTag"
import StatBadge from "./StatBadge"
import { useContext } from "react"
import { StudentContext } from "../store/StudentContext"

interface StudentCardProps {
    obj: Student
}

export default function StudentCard({ obj }: StudentCardProps) {

    let { favoriteIds, updateFavorite, removeStudent } = useContext(StudentContext)
    let isFavorite = favoriteIds.includes(obj.id)

    function toggleFavorite() {
        updateFavorite(obj.id, !isFavorite)
    }


    return (
        <div className="myStudentCard">
            <img className="myAvatar" src={obj.avatar} alt={obj.name}></img>
            <button className={(isFavorite) ? "myFavoriteActive" : "myFavorite"} onClick={toggleFavorite}>
                {(isFavorite) ? "★ Favorite" : "☆ Favorite"}
            </button>
            <button className="myRemoveStudent"
                    onClick={() => removeStudent(obj.id)}>
                Remove Student
            </button>
            <p><b>Name:</b> {obj.name}</p>
            <p><b>ID:</b> {obj.id}</p>
            <p><b>Major:</b> {obj.major}</p>
            <StatBadge label="GPA" value={obj.gpa.toFixed(2)}></StatBadge>
            <StatBadge label="CREDITS" value={obj.credit}></StatBadge>

            <p><b>Status: </b>
                <span className={(obj.gpa >= 3.50) ? "excellent" : "regular"}>
                    {(obj.gpa >= 3.50) ? ("Excellent") : ("Regular")}
                </span>
            </p>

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