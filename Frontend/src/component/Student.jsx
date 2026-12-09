
import React from 'react'
import { Link } from 'react-router-dom'

const Student = () => {

    const StudentList = [
        { SId: 1, StudentName: "Keerthi", Department: "EEE" },
        { SId: 2, StudentName: "Divi", Department: "CSE" },
        { SId: 3, StudentName: "Sree", Department: "ECE" },
    ]

    return (
        <div>
            <h1>Student List</h1>

            {StudentList.map((student) => (
                <div key={student.SId}>
                    <Link to={`/dashboard/student/${student.SId}`}>
                        <button>{student.StudentName}</button>
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default Student
