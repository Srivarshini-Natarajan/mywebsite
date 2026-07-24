import React, { useState } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [chatOpen, setChatOpen] = useState(false);

const [messages, setMessages] = useState([
  {
    sender: "bot",
    text: "Hello! I'm your AI Assistant. How can I help you?"
  }
]);

const [input, setInput] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container py-5">

      {/* Welcome Card */}
      <div className="card shadow border-0 mb-4">
        <div className="card-body text-center">
          <h2 className="fw-bold text-primary">
            Welcome {user?.name || "Student"} 👋
          </h2>
          <p className="text-muted">
            AI Powered Freshers Information Portal
          </p>
        </div>
      </div>

      {/* Menu Cards */}
      <div className="row g-4">

        {/* Timetable */}
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h1>📅</h1>
              <h5>Timetable</h5>
              <p>View Weekly Timetable</p>

              <Link to="/timetable" className="btn btn-primary">
                Open
              </Link>
            </div>
          </div>
        </div>

        {/* Events */}
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h1>🎉</h1>
              <h5>Events</h5>
              <p>College Events</p>

              <Link to="/events" className="btn btn-success">
                Open
              </Link>
            </div>
          </div>
        </div>

        {/* Faculty */}
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h1>👨‍🏫</h1>
              <h5>Faculty</h5>
              <p>Faculty Directory</p>

              <Link to="/faculty" className="btn btn-dark">
                Open
              </Link>
            </div>
          </div>
        </div>

        {/* Lab Print */}
        <div className="col-lg-4 col-md-6 mb-4">
          <div className="card shadow h-100 text-center">
            <div className="card-body">
              <h1>🖨️</h1>
              <h5>Lab Print</h5>
              <p>Download Lab Experiments</p>

              <Link to="/labprint" className="btn btn-warning">
                Open
              </Link>
            </div>
          </div>
        </div>
<div className="col-lg-4 col-md-6 mb-4">

<div className="card shadow text-center">

<div className="card-body">

<h4>📊 Academic Performance</h4>

<p>View Marks & CGPA</p>

<Link
to="/academic"
className="btn btn-info"
>
Open
</Link>

</div>

</div>

</div>

<div className="col-lg-4 col-md-6 mb-4">

<div className="card shadow text-center">

<div className="card-body">

<h4>👤 Student Profile</h4>

<p>View Personal Details</p>

<Link
to="/profile"
className="btn btn-secondary"
>
Open
</Link>

</div>

</div>
</div>
      </div>
<button
  onClick={() => setChatOpen(!chatOpen)}
  style={{
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#0d6efd",
    color: "white",
    border: "none",
    fontSize: "24px",
    cursor: "pointer"
  }}
>
🤖
</button>

{chatOpen && (
<div
style={{
position:"fixed",
bottom:"90px",
right:"20px",
width:"320px",
background:"white",
border:"1px solid #ccc",
borderRadius:"10px",
padding:"15px",
boxShadow:"0 0 10px rgba(0,0,0,0.3)"
}}
>

<h5>Gemini AI Assistant</h5>

<div
style={{
height:"220px",
overflowY:"auto",
marginBottom:"10px"
}}
>

{messages.map((msg,index)=>(
<p key={index}>
<b>{msg.sender==="bot"?"🤖":"👤"}</b> {msg.text}
</p>
))}

</div>

<input
className="form-control"
placeholder="Type here..."
value={input}
onChange={(e)=>setInput(e.target.value)}
/>

<button
className="btn btn-primary mt-3"
onClick={()=>{
if(input==="") return;

setMessages([
...messages,
{sender:"user",text:input},
{sender:"bot",text:"This is demo reply."}
]);

setInput("");
}}
>

Send

</button>

</div>
)}
    </div>
  );
};

export default Dashboard;