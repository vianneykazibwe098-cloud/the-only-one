import React from 'react';
import './HomePage.css'; // Reusing styles

export default function PatientPage({ setCurrentPage, currentUser, appointments, handleCancelAppointment }) {
  return (
    <div className="homepage-container" style={{ paddingTop: '80px', textAlign: 'center' }}>
      <section className="patient-dashboard" style={{ padding: '2rem 5%', minHeight: 'calc(100vh - 200px)' }}>
        <h2>Welcome, {currentUser?.fullName || 'Patient'}!</h2>
        <p>This is your personal dashboard. From here you can schedule and view your appointments.</p>
        
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button className="cta-button" onClick={() => setCurrentPage({ page: 'doctor' })}>
            Schedule a New Appointment
          </button>
          <button 
            onClick={() => setCurrentPage({ page: 'home' })} 
            style={{ 
              padding: '1rem 2rem',
              border: '1px solid #ccc',
              backgroundColor: '#f8f9fa',
              color: '#333',
              cursor: 'pointer',
              borderRadius: '5px',
              fontWeight: '600'
            }}
          > 
            Logout
          </button>
        </div>

        <div className="appointments-list" style={{ marginTop: '3rem', textAlign: 'left', maxWidth: '800px', margin: '3rem auto' }}>
          <h3>My Appointments</h3>
          {appointments && appointments.length > 0 ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {appointments.map((app) => (
                <li key={app.id} style={{
                  background: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '1rem',
                  marginBottom: '1rem',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}>
                  <p><strong>Doctor:</strong> {app.doctorName}</p>
                  <p><strong>Date:</strong> {app.date}</p>
                  <p><strong>Time:</strong> {app.time}</p>
                  {app.message && <p><strong>Reason:</strong> {app.message}</p>}
                  <button 
                    onClick={() => {
                      if (window.confirm('Are you sure you want to cancel this appointment?')) {
                        handleCancelAppointment(app.id);
                      }
                    }}
                    style={{
                      marginTop: '10px',
                      padding: '5px 10px',
                      backgroundColor: '#dc3545', /* Standard danger red */
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}>Cancel Appointment</button>
                </li>
              ))}
            </ul>
          ) : (
            <p>You have no upcoming appointments.</p>
          )}
        </div>

      </section>
    </div>
  );
}