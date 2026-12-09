
import React from 'react'
import { useParams } from 'react-router-dom'

const StudentDetails = () => {

    const { id } = useParams();

    const StudentDetails = [
        { SId: 1, StudentName: "Keerthi", Department: "EEE" },
        { SId: 2, StudentName: "Divi", Department: "CSE" },
        { SId: 3, StudentName: "Sree", Department: "ECE" },
    ]

    const student = StudentDetails.filter(
        (student) => Number(id) === student.SId
    )

    return (
        <div>
            {student.map((s) => (
                <div key={s.SId}>
                    <h1>Student Details of {id}</h1>
                    <p>Student Name: {s.StudentName}</p>
                    <p>Department: {s.Department}</p>
                </div>
            ))}
        </div>
    )
}

export default StudentDetails
