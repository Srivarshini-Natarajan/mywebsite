import React from "react";

const Timetable = () => {

  const staticTimetable = [
    { id: 1, day_of_week: "Monday", time_slot: "09:00 AM - 10:00 AM", subject: "Mathematics I (Calculus)", room: "Room 101" },
    { id: 2, day_of_week: "Monday", time_slot: "10:15 AM - 11:15 AM", subject: "Engineering Physics", room: "Room 102" },
    { id: 3, day_of_week: "Monday", time_slot: "11:30 AM - 12:30 PM", subject: "Problem Solving using Python", room: "Lab 1" },
    { id: 4, day_of_week: "Monday", time_slot: "01:30 PM - 02:30 PM", subject: "Basic Electrical Engineering", room: "Room 104" },
    { id: 5, day_of_week: "Monday", time_slot: "02:45 PM - 03:45 PM", subject: "Professional Communication", room: "Seminar Hall A" },

    { id: 6, day_of_week: "Tuesday", time_slot: "09:00 AM - 10:00 AM", subject: "Engineering Graphics", room: "Drawing Hall 2" },
    { id: 7, day_of_week: "Tuesday", time_slot: "10:15 AM - 11:15 AM", subject: "Problem Solving using Python", room: "Lab 1" },
    { id: 8, day_of_week: "Tuesday", time_slot: "11:30 AM - 12:30 PM", subject: "Mathematics I (Calculus)", room: "Room 101" },
    { id: 9, day_of_week: "Tuesday", time_slot: "01:30 PM - 04:00 PM", subject: "Physics Laboratory", room: "Main Physics Lab" },

    { id: 10, day_of_week: "Wednesday", time_slot: "09:00 AM - 10:00 AM", subject: "Engineering Physics", room: "Room 102" },
    { id: 11, day_of_week: "Wednesday", time_slot: "10:15 AM - 11:15 AM", subject: "Basic Electrical Engineering", room: "Room 104" },
    { id: 12, day_of_week: "Wednesday", time_slot: "11:30 AM - 12:30 PM", subject: "Professional Communication", room: "Seminar Hall A" },
    { id: 13, day_of_week: "Wednesday", time_slot: "01:30 PM - 02:30 PM", subject: "Environmental Science", room: "Room 201" },
    { id: 14, day_of_week: "Wednesday", time_slot: "02:45 PM - 03:45 PM", subject: "Library/Self-Study Hour", room: "Central Library" },

    { id: 15, day_of_week: "Thursday", time_slot: "09:00 AM - 10:00 AM", subject: "Mathematics I (Calculus)", room: "Room 101" },
    { id: 16, day_of_week: "Thursday", time_slot: "10:15 AM - 12:30 PM", subject: "Python Programming Lab", room: "Computing Center 3" },
    { id: 17, day_of_week: "Thursday", time_slot: "01:30 PM - 02:30 PM", subject: "Engineering Graphics", room: "Drawing Hall 2" },
    { id: 18, day_of_week: "Thursday", time_slot: "02:45 PM - 03:45 PM", subject: "NSS / Sports Activity", room: "Main Ground" },

    { id: 19, day_of_week: "Friday", time_slot: "09:00 AM - 10:00 AM", subject: "Basic Electrical Engineering", room: "Room 104" },
    { id: 20, day_of_week: "Friday", time_slot: "10:15 AM - 11:15 AM", subject: "Engineering Physics", room: "Room 102" },
    { id: 21, day_of_week: "Friday", time_slot: "11:30 AM - 12:30 PM", subject: "Environmental Science", room: "Room 201" },
    { id: 22, day_of_week: "Friday", time_slot: "01:30 PM - 04:00 PM", subject: "Electrical Workshop Practice", room: "Workshop Block B" }
  ];

  const workingDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
  ];

  return (
    <div className="container mt-4">

      <div className="card shadow-sm border-0">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">📅 Weekly Class Timetable</h4>
        </div>

        <div
          className="card-body"
          style={{ maxHeight: "650px", overflowY: "auto" }}
        >
          {workingDays.map((day) => {

            const daySlots = staticTimetable.filter(
              (slot) => slot.day_of_week === day
            );

            return (
              <div key={day} className="mb-4">

                <h5 className="text-primary fw-bold border-bottom pb-2">
                  {day}
                </h5>

                <div className="table-responsive">

                  <table className="table table-bordered table-hover">

                    <thead className="table-light">
                      <tr>
                        <th>Time Slot</th>
                        <th>Subject</th>
                        <th>Room</th>
                      </tr>
                    </thead>

                    <tbody>

                      {daySlots.map((slot) => (

                        <tr key={slot.id}>
                          <td>{slot.time_slot}</td>
                          <td>{slot.subject}</td>
                          <td>
                            <span className="badge bg-secondary">
                              {slot.room}
                            </span>
                          </td>
                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>
            );

          })}
        </div>

      </div>

    </div>
  );
};

export default Timetable;