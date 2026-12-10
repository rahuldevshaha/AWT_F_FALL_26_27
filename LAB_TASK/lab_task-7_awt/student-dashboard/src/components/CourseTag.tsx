
interface CourseTagProps {
    courseName: string,
    color: string
}

export default function CourseTag({ courseName, color }: CourseTagProps) {



    return (
        <span className="myCourseTag" style={{ backgroundColor: color }}>
            {courseName}
        </span>
    )
}