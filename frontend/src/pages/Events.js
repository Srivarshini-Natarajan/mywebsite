import React, { useState } from "react";

function Events() {
  const [showForm, setShowForm] = useState(false);

  const [student, setStudent] = useState({
    name: "",
    rollno: "",
    department: "",
  });

  const [registered, setRegistered] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("");

  const staticEvents = [
    {
      id: 1,
      title: "Freshers Welcome Party 2026",
      venue: "Main Auditorium",
      time: "04:00 PM",
      date: "2026-08-05",
      description:
        "The grand official welcome mixer party introducing the new first-year students batch!",
    },
    {
      id: 2,
      title: "Smart India Internal Hackathon",
      venue: "Mac Lab Center",
      time: "09:00 AM",
      date: "2026-08-12",
      description:
        "A rigorous continuous 24-hour coding engineering challenge for solving local institutional issues.",
    },
    {
      id: 3,
      title: "Club Orientation Day",
      venue: "Open Amphitheater",
      time: "10:00 AM",
      date: "2026-08-18",
      description:
        "Explore, discover, and join tech, sports, cultural, and photography student clubs.",
    },
  ];

  const handleRegister = (e) => {
    e.preventDefault();

    if (
      student.name.trim() === "" ||
      student.rollno.trim() === "" ||
      student.department.trim() === ""
    ) {
      alert("Please fill all the details!");
      return;
    }

    setRegistered(true);
    setShowForm(false);

    alert("🎉 Registered Successfully!");
  };

  return (
    <div className="container py-4">
      <div className="card shadow border-0">
        <div className="card-header bg-success text-white">
          <h3 className="mb-0">🎉 Active Campus Events</h3>
        </div>

        <div className="card-body">
          {staticEvents.map((ev) => (
            <div
              key={ev.id}
              className="card mb-3 shadow-sm border-start border-4 border-success"
            >
              <div className="card-body">
                <h5 className="text-success">{ev.title}</h5>

                <p>
                  <strong>📍 Venue:</strong> {ev.venue}
                </p>

                <p>
                  <strong>🕒 Time:</strong> {ev.time}
                </p>

                <p>
                  <strong>📅 Date:</strong> {ev.date}
                </p>

                <p>{ev.description}</p>

                <button
                  className="btn btn-success"
                  onClick={() => {
                    setSelectedEvent(ev.title);
                    setShowForm(true);
                  }}
                >
                  Register
                </button>
              </div>
            </div>
          ))}

          {showForm && (
            <div className="card mt-4 shadow">
              <div className="card-header bg-primary text-white">
                Event Registration Form
              </div>

              <div className="card-body">
                <h5 className="mb-3 text-primary">
                  Event : {selectedEvent}
                </h5>

                <form onSubmit={handleRegister}>
                  <div className="mb-3">
                    <label className="form-label">Student Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={student.name}
                      onChange={(e) =>
                        setStudent({
                          ...student,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Roll Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={student.rollno}
                      onChange={(e) =>
                        setStudent({
                          ...student,
                          rollno: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      className="form-control"
                      value={student.department}
                      onChange={(e) =>
                        setStudent({
                          ...student,
                          department: e.target.value,
                        })
                      }
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Submit Registration
                  </button>
                </form>
              </div>
            </div>
          )}

          {registered && (
            <div className="alert alert-success mt-4">
              <h5>✅ Registration Successful!</h5>

              <p>
                <strong>Name:</strong> {student.name}
              </p>

              <p>
                <strong>Roll Number:</strong> {student.rollno}
              </p>

              <p>
                <strong>Department:</strong> {student.department}
              </p>

              <p>
                <strong>Event:</strong> {selectedEvent}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Events;