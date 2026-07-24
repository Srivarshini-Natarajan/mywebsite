import React from "react";

function Faculty() {

  const staticFaculty = [
    {
      id: 1,
      name: "Dr. Arisaran K.",
      designation: "Professor & Head (HOD)",
      department: "Computer Science & Engineering",
      email: "hod.cse@college.edu",
      office: "Tech Block 302"
    },
    {
      id: 2,
      name: "Prof. Meera Nair",
      designation: "Assistant Professor",
      department: "Information Technology",
      email: "meera.n@college.edu",
      office: "Lab Building 104"
    },
    {
      id: 3,
      name: "Dr. Rajesh Kumar",
      designation: "Associate Professor",
      department: "Mathematics & Data Science",
      email: "rajesh.k@college.edu",
      office: "Science Hub 411"
    },
    {
      id: 4,
      name: "Dr. Shalini Devi",
      designation: "Senior Assistant Professor",
      department: "Physics & Materials Science",
      email: "shalini.d@college.edu",
      office: "Einstein Labs 204"
    },
    {
      id: 5,
      name: "Prof. Anandhu Subramanian",
      designation: "Assistant Professor",
      department: "Electrical & Electronics",
      email: "anandhu.s@college.edu",
      office: "Power Lab Block 12"
    },
    {
      id: 6,
      name: "Mrs. Clara Winston",
      designation: "Senior Lecturer",
      department: "Humanities & Communication",
      email: "clara.w@college.edu",
      office: "Main Admin Wing 105"
    }
  ];

  return (
    <div className="container py-4">
      <div className="card shadow-sm border-0">

        <div className="card-header bg-dark text-white py-3">
          <h4 className="mb-0">👨‍🏫 Faculty Directory</h4>
        </div>

        <div className="card-body">
          <div className="row g-3">

            {staticFaculty.map((faculty) => (

              <div className="col-md-6 col-lg-4" key={faculty.id}>

                <div className="card shadow-sm h-100">

                  <div className="card-body">

                    <h5 className="text-primary">
                      {faculty.name}
                    </h5>

                    <p>
                      <strong>Designation:</strong><br />
                      {faculty.designation}
                    </p>

                    <p>
                      <strong>Department:</strong><br />
                      {faculty.department}
                    </p>

                    <p>
                      <strong>Office:</strong><br />
                      {faculty.office}
                    </p>

                    <p>
                      <strong>Email:</strong><br />
                      <a href={`mailto:${faculty.email}`}>
                        {faculty.email}
                      </a>
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Faculty;