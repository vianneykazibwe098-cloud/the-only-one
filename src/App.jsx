import React, { useState } from 'react';
import SignUp from './SignUp.jsx';
import Login from './Loginpage.jsx';
import HomePage from './HomePage.jsx';
import AppointmentPage from './appointment.jsx';
import PatientPage from './patient.jsx';
import DoctorPage from './doctor.jsx';


function App() { 
  // Centralized state to simulate a database and user session
  const [currentPage, setCurrentPage] = useState({ page: 'home', data: null });
  const [currentUser, setCurrentUser] = useState(null); // To hold the logged-in user's data
  const [users, setUsers] = useState([
    // Pre-populate with a doctor account for testing
    { fullName: 'Dr. Nakato Grace', email: 'doctor@clinic.com', password: 'password123', role: 'doctor' }
  ]); // To hold all registered users
  const [allAppointments, setAllAppointments] = useState([]); // To hold all booked appointments

  // Handler for user sign-up
  const handleSignUp = (newUser) => {
    // Assign a default role of 'patient' to new users
    newUser.role = 'patient';
    setUsers([...users, newUser]);
    alert('Account created successfully! Please log in.');
    setCurrentPage({ page: 'login' });
  };

  // Handler for user login
  const handleLogin = (credentials) => {
    const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
    if (user) { 
      setCurrentUser(user);
      // Navigate based on user role
      if (user.role === 'doctor') {
        setCurrentPage({ page: 'doctorDashboard' });
      } else {
        setCurrentPage({ page: 'patient' });
      }
    } else {
      alert('Invalid email or password.');
    }
  };

  // Handler for booking an appointment
  const handleBookAppointment = (appointmentDetails) => {
    const newAppointment = { ...appointmentDetails, id: Date.now() }; // Add a unique ID
    setAllAppointments([...allAppointments, newAppointment]);
    alert(`Appointment scheduled for ${appointmentDetails.name} with ${appointmentDetails.doctorName}.`);
    setCurrentPage({ page: 'patient' });
  };

  // Handler for canceling an appointment
  const handleCancelAppointment = (appointmentId) => {
    setAllAppointments(allAppointments.filter(app => app.id !== appointmentId));
  };

  // Handler for updating an appointment (e.g., adding notes)
  const handleUpdateAppointment = (updatedAppointment) => {
    setAllAppointments(allAppointments.map(app => app.id === updatedAppointment.id ? updatedAppointment : app));
  };

  const renderPage = () => {
    switch (currentPage.page) {
      case 'signup':
        return <SignUp setCurrentPage={setCurrentPage} handleSignUp={handleSignUp} />;
      case 'login':
        return <Login setCurrentPage={setCurrentPage} handleLogin={handleLogin} />;
      case 'appointment':
        return <AppointmentPage setCurrentPage={setCurrentPage} appointmentData={{...currentPage.data, patientName: currentUser?.fullName, patientEmail: currentUser?.email}} handleBookAppointment={handleBookAppointment} />;
      case 'patient':
        return <PatientPage setCurrentPage={setCurrentPage} currentUser={currentUser} appointments={allAppointments.filter(app => app.email === currentUser?.email)} handleCancelAppointment={handleCancelAppointment} />;
      case 'doctor':
        return <DoctorPage setCurrentPage={setCurrentPage} />;
      case 'doctorDashboard':
        // Pass all appointments for the logged-in doctor
        const doctorAppointments = allAppointments.filter(app => app.doctorName === currentUser?.fullName);
        return <DoctorDashboard setCurrentPage={setCurrentPage} currentUser={currentUser} appointments={doctorAppointments} handleUpdateAppointment={handleUpdateAppointment} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return <>{renderPage()}</>;
}
 
export default App;
