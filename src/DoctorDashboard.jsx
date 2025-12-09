import React, { useState } from 'react';
import './HomePage.css'; // Reusing styles
import './DoctorDashboard.css';

export default function DoctorDashboard({ setCurrentPage, currentUser, appointments, handleUpdateAppointment }) {
  const [selectedPatientEmail, setSelectedPatientEmail] = useState(null);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [notes, setNotes] = useState('');

  // Get a list of unique patients
  const uniquePatients = [...new Map(appointments.map(item => [item['email'], item])).values()];

  const handleSelectPatient = (email) => {
    setSelectedPatientEmail(email);
    setEditingAppointment(null); // Reset editing state
  };

  const handleEditNotes = (appointment) => {
    setEditingAppointment(appointment);
    setNotes(appointment.notes || '');
  };

  const handleSaveNotes = () => {
    handleUpdateAppointment({ ...editingAppointment, notes });
    setEditingAppointment(null);
    setNotes('');
  };

  const patientHistory = selectedPatientEmail ? appointments.filter(app => app.email === selectedPatientEmail) : [];

  return (
    <div className="homepage-container dashboard-container">
      <section className="patient-dashboard dashboard-section">
        <h2>Welcome, {currentUser?.fullName || 'Doctor'}!</h2>
        <p>This is your dashboard. You can view your patient's history and manage appointments.</p>
        <button onClick={() => setCurrentPage({ page: 'home' })} className="dashboard-logout-btn">
          Logout
        </button>

        <div className="dashboard-content">
          {/* Patient List */}
          <div className="patient-list-container">
            <h3>Your Patients</h3>
            {uniquePatients.length > 0 ? (
              <ul className="patient-list">
                {uniquePatients.map(patient => (
                  <li
                    key={patient.email}
                    onClick={() => handleSelectPatient(patient.email)}
                    className={`patient-list-item ${selectedPatientEmail === patient.email ? 'selected' : ''}`}
                  >
                    {patient.name} ({patient.email})
                  </li>
                ))}
              </ul>
            ) : (
              <p>You have no patients with appointments yet.</p>
            )}
          </div>

          {/* Patient History */}
          <div className="history-container">
            <h3>Patient Appointment History</h3>
            {selectedPatientEmail ? (
              patientHistory.length > 0 ? (
                <ul className="appointment-history-list">
                  {patientHistory.map(app => (
                    <li key={app.id} className="appointment-card">
                      <p><strong>Date:</strong> {app.date} at {app.time}</p>
                      {app.message && <p><strong>Reason for Visit:</strong> {app.message}</p>}
                      
                      {editingAppointment?.id === app.id ? (
                        <div>
                          <textarea 
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows="3"
                            className="appointment-card-notes-textarea"
                            placeholder="Add visit notes..."
                          />
                          <button onClick={handleSaveNotes} className="notes-save-btn">Save Notes</button>
                          <button onClick={() => setEditingAppointment(null)} className="notes-cancel-btn">Cancel</button>
                        </div>
                      ) : (
                        <div>
                          <p><strong>Visit Notes:</strong> {app.notes || 'No notes for this visit.'}</p>
                          <button onClick={() => handleEditNotes(app)} className="edit-notes-btn">
                            {app.notes ? 'Edit Notes' : 'Add Notes'}
                          </button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No appointments found for this patient.</p>
              )
            ) : (
              <p>Select a patient from the list to view their history.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}