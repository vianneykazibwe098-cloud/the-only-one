import React, { useState } from 'react';
import './HomePage.css'; // Using styles from HomePage
import './AppointmentPage.css';

export default function AppointmentPage({ setCurrentPage, appointmentData, handleBookAppointment }) {
  const [appointment, setAppointment] = useState({
    name: appointmentData?.patientName || '', // Assuming patient name might be passed
    email: appointmentData?.patientEmail || '', // Assuming patient email might be passed
    doctorName: appointmentData?.doctorName || '',
    date: appointmentData?.date || '',
    time: appointmentData?.time || '',
    message: appointmentData?.message || '',
    notes: '', // Add a field for doctor's notes
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAppointment({ ...appointment, [name]: value });
  };

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    if (!appointment.name || !appointment.email || !appointment.doctorName || !appointment.date || !appointment.time) {
      alert('Please fill in all required fields (Name, Email, Doctor, Date, Time).');
      return;
    }
    // Pass the appointment details up to the App component
    handleBookAppointment(appointment);
  };

  return (
    <div className="homepage-container">
      <section id="appointment" className="appointment-section appointment-page-section">
        <h2>Schedule an Appointment</h2>
        <p>Please fill out the form below to schedule your appointment.</p>
        <form className="appointment-form" onSubmit={handleAppointmentSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={appointment.name} onChange={handleInputChange} required />
          <input type="email" name="email" placeholder="Email Address" value={appointment.email} onChange={handleInputChange} required readOnly={!!appointmentData?.patientEmail} />
          <input type="text" name="doctorName" placeholder="Doctor's Name" value={appointment.doctorName} onChange={handleInputChange} required readOnly={!!appointmentData?.doctorName} />
          <input type="date" name="date" value={appointment.date} onChange={handleInputChange} required readOnly={!!appointmentData?.date} />
          <input type="time" name="time" value={appointment.time} onChange={handleInputChange} required readOnly={!!appointmentData?.time} />
          <textarea name="message" placeholder="Reason for your visit (optional)" rows="4" value={appointment.message} onChange={handleInputChange}></textarea>
          <button type="submit" className="submit-appointment-btn">Request Appointment</button>
        </form>
        <button onClick={() => setCurrentPage({ page: 'doctor' })} className="back-to-selection-btn">
          Back to Doctor Selection
        </button>
      </section>
    </div>
  );
}