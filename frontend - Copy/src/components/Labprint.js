import React, { useState } from 'react';

const Labprint = () => {
  const [selectedSubject, setSelectedSubject] = useState('All');

  // Hardcoded simple array - NO backend or SQL required!
  const experiments = [
    // Python Programming
    { id: 1, subject: 'Python Programming', expNo: 'Exp 01', title: 'Basic Math Operations & Variable Input Handling', pages: '2 Pages', fileUrl: '#' },
    { id: 2, subject: 'Python Programming', expNo: 'Exp 02', title: 'String Manipulation & Conditional Logic Problems', pages: '3 Pages', fileUrl: '#' },
    { id: 3, subject: 'Python Programming', expNo: 'Exp 03', title: 'Lists, Tuples, and Dictionaries Data Processing', pages: '4 Pages', fileUrl: '#' },
    { id: 4, subject: 'Python Programming', expNo: 'Exp 04', title: 'Functions, Recursion & File Input/Output Operations', pages: '3 Pages', fileUrl: '#' },
    
    // Engineering Physics
    { id: 5, subject: 'Engineering Physics', expNo: 'Exp 01', title: 'Determination of Wavelength of Laser using Diffraction Grating', pages: '2 Pages', fileUrl: '#' },
    { id: 6, subject: 'Engineering Physics', expNo: 'Exp 02', title: 'Numerical Aperture & Acceptance Angle of Optical Fiber', pages: '3 Pages', fileUrl: '#' },
    { id: 7, subject: 'Engineering Physics', expNo: 'Exp 03', title: 'Resolving Power of Telescope & Vernier Calliper Calculations', pages: '2 Pages', fileUrl: '#' },

    // Basic Electrical Engg
    { id: 8, subject: 'Basic Electrical Engg', expNo: 'Exp 01', title: 'Verification of Kirchhoff\'s Voltage (KVL) & Current Laws (KCL)', pages: '3 Pages', fileUrl: '#' },
    { id: 9, subject: 'Basic Electrical Engg', expNo: 'Exp 02', title: 'Open Circuit & Short Circuit Test on Single Phase Transformer', pages: '4 Pages', fileUrl: '#' },
    { id: 10, subject: 'Basic Electrical Engg', expNo: 'Exp 03', title: 'Measurement of Power in 3-Phase Circuit using Two Wattmeters', pages: '3 Pages', fileUrl: '#' }
  ];

  const subjects = ['All', 'Python Programming', 'Engineering Physics', 'Basic Electrical Engg'];

  const filteredExperiments = selectedSubject === 'All' 
    ? experiments 
    : experiments.filter(e => e.subject === selectedSubject);

  const handlePrint = (exp) => {
    // Opens a clean print trigger window
    alert(`Downloading/Printing: ${exp.subject} - ${exp.expNo}: ${exp.title}`);
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-primary text-white py-3 d-flex justify-content-between align-items-center">
        <h5 className="m-0 fw-bold">🖨️ Simple Lab Experiments Print Hub</h5>
        <span className="badge bg-light text-primary fw-bold">No Database Required</span>
      </div>

      <div className="card-body">
        {/* Subject Filter Buttons */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`btn btn-sm ${selectedSubject === subj ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              {subj}
            </button>
          ))}
        </div>

        {/* Clean Experiments Printable List */}
        <div className="table-responsive">
          <table className="table table-hover align-middle border">
            <thead className="table-light">
              <tr>
                <th style={{ width: '10%' }}>Exp No.</th>
                <th style={{ width: '22%' }}>Subject</th>
                <th>Experiment Title</th>
                <th style={{ width: '12%' }}>Length</th>
                <th style={{ width: '15%' }} className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredExperiments.map((exp) => (
                <tr key={exp.id}>
                  <td>
                    <span className="badge bg-secondary">{exp.expNo}</span>
                  </td>
                  <td className="fw-semibold text-dark">{exp.subject}</td>
                  <td>{exp.title}</td>
                  <td className="text-muted small">{exp.pages}</td>
                  <td className="text-end">
                    <button 
                      onClick={() => handlePrint(exp)}
                      className="btn btn-sm btn-outline-primary fw-bold"
                    >
                      🖨️ Print PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Labprint;