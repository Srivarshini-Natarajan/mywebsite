import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Labprint from '../components/Labprint';

const Dashboard = () => {
  // Hardcoded Static Data to guarantee it works instantly for your hackathon demo
  const staticTimetable = [
    { id: 1, day_of_week: 'Monday', time_slot: '09:00 AM - 10:00 AM', subject: 'Mathematics I (Calculus)', room: 'Room 101' },
    { id: 2, day_of_week: 'Monday', time_slot: '10:15 AM - 11:15 AM', subject: 'Engineering Physics', room: 'Room 102' },
    { id: 3, day_of_week: 'Monday', time_slot: '11:30 AM - 12:30 PM', subject: 'Problem Solving using Python', room: 'Lab 1' },
    { id: 4, day_of_week: 'Monday', time_slot: '01:30 PM - 02:30 PM', subject: 'Basic Electrical Engineering', room: 'Room 104' },
    { id: 5, day_of_week: 'Monday', time_slot: '02:45 PM - 03:45 PM', subject: 'Professional Communication', room: 'Seminar Hall A' },

    { id: 6, day_of_week: 'Tuesday', time_slot: '09:00 AM - 10:00 AM', subject: 'Engineering Graphics', room: 'Drawing Hall 2' },
    { id: 7, day_of_week: 'Tuesday', time_slot: '10:15 AM - 11:15 AM', subject: 'Problem Solving using Python', room: 'Lab 1' },
    { id: 8, day_of_week: 'Tuesday', time_slot: '11:30 AM - 12:30 PM', subject: 'Mathematics I (Calculus)', room: 'Room 101' },
    { id: 9, day_of_week: 'Tuesday', time_slot: '01:30 PM - 04:00 PM', subject: 'Physics Laboratory', room: 'Main Physics Lab' },

    { id: 10, day_of_week: 'Wednesday', time_slot: '09:00 AM - 10:00 AM', subject: 'Engineering Physics', room: 'Room 102' },
    { id: 11, day_of_week: 'Wednesday', time_slot: '10:15 AM - 11:15 AM', subject: 'Basic Electrical Engineering', room: 'Room 104' },
    { id: 12, day_of_week: 'Wednesday', time_slot: '11:30 AM - 12:30 PM', subject: 'Professional Communication', room: 'Seminar Hall A' },
    { id: 13, day_of_week: 'Wednesday', time_slot: '01:30 PM - 02:30 PM', subject: 'Environmental Science', room: 'Room 201' },
    { id: 14, day_of_week: 'Wednesday', time_slot: '02:45 PM - 03:45 PM', subject: 'Library/Self-Study Hour', room: 'Central Library' },

    { id: 15, day_of_week: 'Thursday', time_slot: '09:00 AM - 10:00 AM', subject: 'Mathematics I (Calculus)', room: 'Room 101' },
    { id: 16, day_of_week: 'Thursday', time_slot: '10:15 AM - 12:30 PM', subject: 'Python Programming Lab', room: 'Computing Center 3' },
    { id: 17, day_of_week: 'Thursday', time_slot: '01:30 PM - 02:30 PM', subject: 'Engineering Graphics', room: 'Drawing Hall 2' },
    { id: 18, day_of_week: 'Thursday', time_slot: '02:45 PM - 03:45 PM', subject: 'NSS/Sports Activity', room: 'Main Ground' },

    { id: 19, day_of_week: 'Friday', time_slot: '09:00 AM - 10:00 AM', subject: 'Basic Electrical Engineering', room: 'Room 104' },
    { id: 20, day_of_week: 'Friday', time_slot: '10:15 AM - 11:15 AM', subject: 'Engineering Physics', room: 'Room 102' },
    { id: 21, day_of_week: 'Friday', time_slot: '11:30 AM - 12:30 PM', subject: 'Environmental Science', room: 'Room 201' },
    { id: 22, day_of_week: 'Friday', time_slot: '01:30 PM - 04:00 PM', subject: 'Electrical Workshop Practice', room: 'Workshop Block B' }
  ];

  const staticFaculty = [
    { id: 1, name: 'Dr. Arisaran K.', designation: 'Professor & Head (HOD)', department: 'Computer Science & Engineering', email: 'hod.cse@college.edu', office: 'Tech Block 302' },
    { id: 2, name: 'Prof. Meera Nair', designation: 'Assistant Professor', department: 'Information Technology', email: 'meera.n@college.edu', office: 'Lab Building 104' },
    { id: 3, name: 'Dr. Rajesh Kumar', designation: 'Associate Professor', department: 'Mathematics & Data Science', email: 'rajesh.k@college.edu', office: 'Science Hub 411' },
    { id: 4, name: 'Dr. Shalini Devi', designation: 'Senior Assistant Professor', department: 'Physics & Materials Science', email: 'shalini.d@college.edu', office: 'Einstein Labs 204' },
    { id: 5, name: 'Prof. Anandhu Subramanian', designation: 'Assistant Professor', department: 'Electrical & Electronics', email: 'anandhu.s@college.edu', office: 'Power Lab Block 12' },
    { id: 6, name: 'Mrs. Clara Winston', designation: 'Senior Lecturer', department: 'Humanities & Communication', email: 'clara.w@college.edu', office: 'Main Admin Wing 105' }
  ];

  const staticEvents = [
    { id: 1, title: "Freshers Welcome Party 2026", venue: "Main Auditorium", time: "04:00 PM", date: "2026-08-05", description: "The grand official welcome mixer party introducing the new first-year students batch!" },
    { id: 2, title: "Smart India Internal Hackathon", venue: "Mac Lab Center", time: "09:00 AM", date: "2026-08-12", description: "A rigorous continuous 24-hour coding engineering challenge for solving local institutional issues." },
    { id: 3, title: "Club Orientation Day", venue: "Open Amphitheater", time: "10:00 AM", date: "2026-08-18", description: "Explore, discover, and join tech, sports, cultural, and photography student clubs." }
  ];

  // AI Bot System Local Reactive States
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Hello Srivarshini! I am your Gemini Assistant. Ask me anything about your 5-day timetable, faculty offices, or events!' }]);
  const [inputMessage, setInputMessage] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const chatEndRef = useRef(null);

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  const workingDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = { sender: 'user', text: inputMessage };
    setMessages(prev => [...prev, userMsg]);
    const currentQuery = inputMessage;
    setInputMessage('');
    setAiLoading(true);

    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      // Connects to your backend server running Gemini
      const res = await axios.post('http://localhost:5000/api/chatbot', { message: currentQuery }, config);
      setMessages(prev => [...prev, { sender: 'bot', text: res.data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Error connecting to the AI grid server.' }]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 bg-light min-vh-100 position-relative">
      <div className="container">
        
        {/* Welcome Block Banner */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-dark text-white p-4 shadow-sm border-0 rounded-3">
              <h2 className="fw-bold m-0">🏫 Freshers Academic Hub Dashboard</h2>
              <p className="text-light-50 m-0 mt-1">Welcome back, {user?.name || 'Srivarshini'}! View your full 5-day academic schedule, connect with teachers, or converse with Gemini.</p>
            </div>
          </div>
        </div>

        <div className="row g-4">
          
          {/* Main 5-Day Organized Timetable Module Block */}
          <div className="col-lg-8 col-12">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-header bg-primary text-white py-3 fw-bold">📅 Official Weekly Class Academic Schedule</div>
              <div className="card-body p-3" style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {workingDays.map((day) => {
                  const daySlots = staticTimetable.filter(slot => slot.day_of_week === day);
                  return (
                    <div key={day} className="mb-4">
                      <h5 className="fw-bold text-primary border-bottom pb-2">{day}</h5>
                      {daySlots.length > 0 ? (
                        <div className="table-responsive">
                          <table className="table table-sm table-hover align-middle text-nowrap">
                            <thead className="table-light">
                              <tr>
                                <th style={{ width: '35%' }}>Time Slot</th>
                                <th style={{ width: '45%' }}>Core Subject Course</th>
                                <th style={{ width: '20%' }}>Lecture Room</th>
                              </tr>
                            </thead>
                            <tbody>
                              {daySlots.map((slot) => (
                                <tr key={slot.id}>
                                  <td>{slot.time_slot}</td>
                                  <td className="fw-semibold">{slot.subject}</td>
                                  <td><span className="badge bg-secondary">{slot.room}</span></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="text-muted small ps-2">No active class blocks configured for this day.</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Incoming Campus Events Feed Panel */}
          <div className="col-lg-4 col-12">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-success text-white py-3 fw-bold">🎉 Active Campus Events</div>
              <div className="card-body scroll-container" style={{ maxHeight: '585px', overflowY: 'auto' }}>
                {staticEvents.map((ev) => (
                  <div key={ev.id} className="p-3 border rounded-3 mb-3 bg-white shadow-sm border-start border-success border-4">
                    <h6 className="fw-bold text-success mb-1">{ev.title}</h6>
                    <small className="d-block text-muted mb-2">📍 {ev.venue} | 🕒 {ev.time} ({ev.date})</small>
                    <p className="small text-secondary mb-0">{ev.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Faculty Profiles Catalog Matrix */}
          <div className="col-12 mt-2">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-dark text-white py-3 fw-bold">👥 First-Year Mentorship & Faculty Directory</div>
              <div className="card-body p-4">
                <div className="row g-3">
                  {staticFaculty.map((prof) => (
                    <div key={prof.id} className="col-lg-4 col-md-6 col-12">
                      <div className="card border p-3 h-100 bg-white shadow-sm">
                        <h6 className="fw-bold mb-1 text-primary">{prof.name}</h6>
                        <span className="small text-uppercase text-muted d-block mb-2 fw-medium">{prof.designation}</span>
                        <div className="small border-top pt-2 text-secondary">
                          <div><strong>Dept:</strong> {prof.department}</div>
                          <div><strong>Office Location:</strong> {prof.office}</div>
                          <div className="text-truncate"><strong>Email:</strong> <a href={`mailto:${prof.email}`} className="text-decoration-none">{prof.email}</a></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <div className="container">
         {/* Existing Dashboard */}
        <Labprint />
      </div>
      {/* Floating Chat Trigger Button */}
      <button 
        onClick={() => setChatOpen(!chatOpen)}
        className="btn btn-primary rounded-circle shadow-lg position-fixed d-flex align-items-center justify-content-center"
        style={{ bottom: '24px', right: '24px', width: '60px', height: '60px', zIndex: '1050', fontSize: '24px' }}
      >
        {chatOpen ? '❌' : '🤖'}
      </button>

      {/* Floating Action AI Support Conversation Window Box */}
      {chatOpen && (
        <div className="card position-fixed shadow-lg border-0 d-flex flex-column" 
             style={{ bottom: '96px', right: '24px', width: '360px', height: '450px', zIndex: '1050', borderRadius: '12px', overflow: 'hidden' }}>
          <div className="card-header bg-primary text-white fw-bold d-flex justify-content-between align-items-center py-3">
            <span>✨ College Gemini Assistant</span>
            <span className="badge bg-light text-primary">Live</span>
          </div>
          
          <div className="card-body bg-light flex-grow-1 p-3" style={{ overflowY: 'auto' }}>
            {messages.map((msg, index) => (
              <div key={index} className={`d-flex mb-2 ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
                <div className={`p-2.5 rounded-3 small ${msg.sender === 'user' ? 'bg-primary text-white' : 'bg-white text-dark shadow-sm'}`} style={{ maxWidth: '80%' }}>
                  {msg.text}
                </div>
              </div>
            ))}
            {aiLoading && (
              <div className="d-flex justify-content-start mb-2">
                <div className="p-2 bg-white text-muted rounded-3 shadow-sm small">
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>Processing...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="card-footer bg-white p-2 border-top d-flex">
            <input 
              type="text" 
              className="form-control form-control-sm me-2 border-0 bg-light" 
              placeholder="Ask about classes, rooms, timings..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={aiLoading}
            />
            <button type="submit" className="btn btn-primary btn-sm px-3" disabled={aiLoading || !inputMessage.trim()}>Send</button>
          </form>
        </div>
      )}

    </div>
  );
};


export default Dashboard;