import React, { useState } from 'react'
import students from '../data'

const reportcard = () => {

    const [studentdata, setstudentdata] = useState(students)

    function submithandler(e) {
        e.preventDefault()

        let studentobj = {
            name: e.target.name.value,
            marks: Number(e.target.marks.value),
        }

        setstudentdata((prevdata) => {
            return [...prevdata, studentobj]
        })

        e.target.reset()
    }
    
    const total = studentdata.reduce((sum, s) => sum + Number(s.marks), 0)
    const average = studentdata.length ? (total / studentdata.length).toFixed(2) : 0
    const passed = studentdata.filter(s => s.marks >= 40).length
    const failed = studentdata.filter(s => s.marks < 40).length

    return (
        <div>
            <h1>Reportcard</h1>

            <form onSubmit={submithandler}>
                <input name='name' placeholder='name' />
                <input name='marks' placeholder='marks' type='number' />
                <button>add details</button>
            </form>

            <div>
                <p>total: {total}</p>
                <p>Average: {average}</p>
                <p style={{ color: "green" }}>Passed: {passed}</p>
                <p style={{ color: "red" }}>Failed: {failed}</p>
            </div>

            {
                studentdata.map((item, index) => {
                    const status = item.marks >= 40 ? "Pass" : "Fail"

                    return <div key={index}>
                        <p>{item.name}</p>
                        <p>{item.marks}</p>

                        <p style={{ color: status === "Pass" ? "green" : "red" }}>
                            {status}
                        </p>

                        <hr />
                    </div>
                })
            }
        </div>
    )
}

export default reportcard