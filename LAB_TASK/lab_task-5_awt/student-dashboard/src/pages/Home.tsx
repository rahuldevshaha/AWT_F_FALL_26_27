import StudentCard from "../components/StudentCard.tsx";

export type Student = {
    name: string,
    id: string,
    cgpa: number,
    courses: string[]
}

const stu1: Student =
    {
        name: "Rahul",
        id: "23-12345-1",
        cgpa: 3.80,
        courses: ["AWT", "Software Engineering"]
    }

const stu2: Student =
    {
        name: "Sam",
        id: "23-12346-1",
        cgpa: 3.95,
        courses: ["AWT", "Computer Networks"]
    }

const stu3: Student =
    {
        name: "Tom",
        id: "23-12347-1",
        cgpa: 2.90,
        courses: ["Database", "AWT"]
    }

let stuArr: Student[] = [stu1, stu2, stu3]

export default function Home() {

    return (

        <div className="myDashboard" id="students">

            <h2>Student List</h2>

            <p>Total Students: {stuArr.length}</p>

            <div id="students">

                {
                    stuArr.map((stu) => (
                        <StudentCard key={stu.id} obj={stu}></StudentCard>
                    ))
                }
            </div>

        </div>

    )
}