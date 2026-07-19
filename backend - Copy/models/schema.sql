USE freshers_portal_db;

-- Clear old mock data if exists
TRUNCATE TABLE timetable;
TRUNCATE TABLE faculty;

-- Complete 5-Day Academic Timetable Seeding
INSERT INTO timetable (day_of_week, time_slot, subject, room) VALUES
-- Monday
('Monday', '09:00 AM - 10:00 AM', 'Mathematics I (Calculus)', 'Room 101'),
('Monday', '10:15 AM - 11:15 AM', 'Engineering Physics', 'Room 102'),
('Monday', '11:30 AM - 12:30 PM', 'Problem Solving using Python', 'Lab 1'),
('Monday', '01:30 PM - 02:30 PM', 'Basic Electrical Engineering', 'Room 104'),
('Monday', '02:45 PM - 03:45 PM', 'Professional Communication', 'Seminar Hall A'),

-- Tuesday
('Tuesday', '09:00 AM - 10:00 AM', 'Engineering Graphics', 'Drawing Hall 2'),
('Tuesday', '10:15 AM - 11:15 AM', 'Problem Solving using Python', 'Lab 1'),
('Tuesday', '11:30 AM - 12:30 PM', 'Mathematics I (Calculus)', 'Room 101'),
('Tuesday', '01:30 PM - 04:00 PM', 'Physics Laboratory', 'Main Physics Lab'),

-- Wednesday
('Wednesday', '09:00 AM - 10:00 AM', 'Engineering Physics', 'Room 102'),
('Wednesday', '10:15 AM - 11:15 AM', 'Basic Electrical Engineering', 'Room 104'),
('Wednesday', '11:30 AM - 12:30 PM', 'Professional Communication', 'Seminar Hall A'),
('Wednesday', '01:30 PM - 02:30 PM', 'Environmental Science', 'Room 201'),
('Wednesday', '02:45 PM - 03:45 PM', 'Library/Self-Study Hour', 'Central Library'),

-- Thursday
('Thursday', '09:00 AM - 10:00 AM', 'Mathematics I (Calculus)', 'Room 101'),
('Thursday', '10:15 AM - 12:30 PM', 'Python Programming Lab', 'Computing Center 3'),
('Thursday', '01:30 PM - 02:30 PM', 'Engineering Graphics', 'Drawing Hall 2'),
('Thursday', '02:45 PM - 03:45 PM', 'NSS/Sports Activity', 'Main Ground'),

-- Friday
('Friday', '09:00 AM - 10:00 AM', 'Basic Electrical Engineering', 'Room 104'),
('Friday', '10:15 AM - 11:15 AM', 'Engineering Physics', 'Room 102'),
('Friday', '11:30 AM - 12:30 PM', 'Environmental Science', 'Room 201'),
('Friday', '01:30 PM - 04:00 PM', 'Electrical Workshop Practice', 'Workshop Block B');


-- Complete College Faculty Directory Seeding
INSERT INTO faculty (name, designation, department, email, office) VALUES
('Dr. Arisaran K.', 'Professor & Head (HOD)', 'Computer Science & Engineering', 'hod.cse@college.edu', 'Tech Block 302'),
('Prof. Meera Nair', 'Assistant Professor', 'Information Technology', 'meera.n@college.edu', 'Lab Building 104'),
('Dr. Rajesh Kumar', 'Associate Professor', 'Mathematics & Data Science', 'rajesh.k@college.edu', 'Science Hub 411'),
('Dr. Shalini Devi', 'Senior Assistant Professor', 'Physics & Materials Science', 'shalini.d@college.edu', 'Einstein Labs 204'),
('Prof. Anandhu Subramanian', 'Assistant Professor', 'Electrical & Electronics', 'anandhu.s@college.edu', 'Power Lab Block 12'),
('Mrs. Clara Winston', 'Senior Lecturer', 'Humanities & Communication', 'clara.w@college.edu', 'Main Admin Wing 105');