import React from "react";

function StudentProfile() {

  const student = {
    name: "Srivarshini",
    regno: "23CSE101",
    department: "Computer Science and Engineering",
    year: "First Year",
    email: "srivarshini@gmail.com",
    phone: "9876543210",
    blood: "B+",
    mentor: "Dr. Arisaran",
    bus: "Route 12"
  };

  return (

    <div className="container py-4">

      <div className="card shadow">

        <div className="card-header bg-success text-white">
          <h3>👤 Student Profile</h3>
        </div>

        <div className="card-body">

          <div className="text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Student"
              width="120"
            />

          </div>

          <hr />

          <p><strong>Name :</strong> {student.name}</p>

          <p><strong>Register Number :</strong> {student.regno}</p>

          <p><strong>Department :</strong> {student.department}</p>

          <p><strong>Year :</strong> {student.year}</p>

          <p><strong>Email :</strong> {student.email}</p>

          <p><strong>Phone :</strong> {student.phone}</p>

          <p><strong>Blood Group :</strong> {student.blood}</p>

          <p><strong>Mentor :</strong> {student.mentor}</p>

          <p><strong>Bus Route :</strong> {student.bus}</p>

        </div>

      </div>

    </div>

  );
}

export default StudentProfile;