import React from "react";

function AcademicPerformance() {

  const student = {
    name: "Srivarshini",
    regno: "23CSE101",
    department: "Computer Science and Engineering",
    semester: "I",
    attendance: "95%",
    cgpa: "9.1"
  };

  const subjects = [
    { id: 1, subject: "Mathematics", marks: 92 },
    { id: 2, subject: "Engineering Physics", marks: 89 },
    { id: 3, subject: "Python Programming", marks: 95 },
    { id: 4, subject: "Professional Communication", marks: 90 },
    { id: 5, subject: "Basic Electrical Engineering", marks: 87 }
  ];

  return (
    <div className="container py-4">

      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          <h3>📊 Academic Performance</h3>
        </div>

        <div className="card-body">

          <h5>Student Details</h5>

          <p><strong>Name :</strong> {student.name}</p>
          <p><strong>Register No :</strong> {student.regno}</p>
          <p><strong>Department :</strong> {student.department}</p>
          <p><strong>Semester :</strong> {student.semester}</p>

          <hr />

          <table className="table table-bordered">

            <thead className="table-dark">

              <tr>
                <th>Subject</th>
                <th>Marks</th>
              </tr>

            </thead>

            <tbody>

              {subjects.map((sub) => (

                <tr key={sub.id}>
                  <td>{sub.subject}</td>
                  <td>{sub.marks}</td>
                </tr>

              ))}

            </tbody>

          </table>

          <h5>Attendance : {student.attendance}</h5>

          <h5>CGPA : ⭐ {student.cgpa}</h5>

        </div>

      </div>

    </div>
  );
}

export default AcademicPerformance;