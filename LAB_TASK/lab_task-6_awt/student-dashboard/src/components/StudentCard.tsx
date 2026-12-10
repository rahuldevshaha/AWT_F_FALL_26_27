import type { Student } from "../pages/Home"
import CourseTag from "./CourseTag"
import StatBadge from "./StatBadge"
import { useState } from "react"


interface StudentCardProps {
    obj: Student,
    favorite: boolean,
    updateFavorite: (id: string, isFavorite: boolean) => void
}

export default function StudentCard({ obj, favorite, updateFavorite }: StudentCardProps) {
    let [isFavorite, setIsFavorite] = useState<boolean>(favorite)

    function toggleFavorite() {
        setIsFavorite(!isFavorite)
        updateFavorite(obj.id, !isFavorite)
    }


    return (
        <div className="myStudentCard">
            <img className="myAvatar" src={obj.avatar} alt={obj.name}></img>
            <button className={(isFavorite) ? "myFavoriteActive" : "myFavorite"} onClick={toggleFavorite}>
                {(isFavorite) ? "★ Favorite" : "☆ Favorite"}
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