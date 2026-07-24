import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Timetable from "./pages/Timetable";
import Events from "./pages/Events";
import Faculty from "./pages/Faculty";
import Labprint from "./components/Labprint";
import AcademicPerformance from "./pages/AcademicPerformance";
import StudentProfile from "./pages/StudentProfile";
import LabprintPage from "./pages/LabprintPage";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
  path="/Timetable"
  element={
    <ProtectedRoute>
      <Timetable />
    </ProtectedRoute>
  }
/>

<Route
  path="/Events"
  element={
    <ProtectedRoute>
      <Events />
    </ProtectedRoute>
  }
/>

<Route
  path="/Faculty"
  element={
    <ProtectedRoute>
      <Faculty />
    </ProtectedRoute>
  }
/>

<Route
  path="/Labprint"
  element={
    <ProtectedRoute>
      <Labprint />
    </ProtectedRoute>
  }
/>

<Route
path="/academic"
element={
<ProtectedRoute>
<AcademicPerformance />
</ProtectedRoute>
}
/>

<Route
path="/profile"
element={
<ProtectedRoute>
<StudentProfile />
</ProtectedRoute>
}
/>

<Route
path="/labprint"
element={
<ProtectedRoute>
<LabprintPage />
</ProtectedRoute>
}
/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;