import StudentCard from "../components/StudentCard"
import StatBadge from "../components/StatBadge.tsx";

export type Student = {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[]
}

const stu1: Student =
    {
        name: "Rahul",
        id: "24-58397-2",
        avatar: "/images/av1.jpg",
        gpa: 3.80,
        major: "CSE",
        courses: ["AWT", "Machine Learning"]
    }

const stu2: Student =
    {
        name: "Raj",
        id: "23-12346-1",
        avatar: "/images/av2.png",
        gpa: 3.95,
        major: "CSE",
        courses: ["AWT", "Computer Network"]
    }

const stu3: Student =
    {
        name: "Prem",
        id: "22-12347-2",
        avatar: "/images/av3.png",
        gpa: 2.90,
        major: "EEE",
        courses: ["Database", "AWT"]
    }

const stu4: Student =
    {
        name: "Rupom",
        id: "24-12348-3",
        avatar: "/images/av4.webp",
        gpa: 3.50,
        major: "CSE",
        courses: ["AWT", "Data Science"]
    }

let stuArr: Student[] = [stu1, stu2, stu3, stu4]

export default function Home() {

    return (
        <div className="myDashboard" id="students">

            <h2>Student List</h2>
            <StatBadge label="Total Students" value={stuArr.length}></StatBadge>

            <div className="myStudentList">
                {
                    stuArr.map((stu) => (
                        <StudentCard key={stu.id} obj={stu}></StudentCard>
                    ))
                }
            </div>

        </div>
    )
}