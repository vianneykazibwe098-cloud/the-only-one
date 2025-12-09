import React, { useState, useEffect } from 'react';
import './HomePage.css'; 
import './DoctorPage.css';

const mockDoctors = [
  { id: 'doc1', name: 'Dr. Nakato Grace', specialty: 'General Practitioner', imageUrl: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', schedule: { 1: { start: '09:00', end: '17:00' }, 2: { start: '09:00', end: '13:00' } } }, // Mon, Tue
  { id: 'doc2', name: 'Dr. Okello John', specialty: 'Pediatrician', imageUrl: 'https://images.pexels.com/photos/4173239/pexels-photo-4173239.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', schedule: { 1: { start: '10:00', end: '18:00' }, 3: { start: '10:00', end: '18:00' }, 4: { start: '13:00', end: '17:00' } } }, // Mon, Wed, Thu
  { id: 'doc3', name: 'Dr. Achen Specioza', specialty: 'Dermatologist', imageUrl: 'https://images.pexels.com/photos/4173254/pexels-photo-4173254.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', schedule: { 2: { start: '08:00', end: '12:00' }, 5: { start: '08:00', end: '12:00' } } }, // Tue, Fri
  { id: 'doc4', name: 'Dr. Byamukama David', specialty: 'Cardiologist', imageUrl: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', schedule: { 1: { start: '09:00', end: '17:00' }, 5: { start: '09:00', end: '17:00' } } }, // Mon, Fri
  { id: 'doc5', name: 'Dr. Namazzi Evelyn', specialty: 'Dentist', imageUrl: 'https://images.pexels.com/photos/5355823/pexels-photo-5355823.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', schedule: { 2: { start: '14:00', end: '18:00' }, 3: { start: '14:00', end: '18:00' } } }, // Tue, Wed
];


const mockBookedSlots = {
  'doc1': {
    '2025-12-08': ['10:00', '14:00'], 
  },
  'doc2': {
    '2025-12-08': ['11:00', '13:00', '16:00'],
  },
  'doc3': {
    '2025-12-09': ['09:00'], 
  },
  'doc4': {
    '2025-12-08': ['09:00', '11:00'],
  },
  'doc5': {
    '2025-12-09': ['15:00', '16:00'], 
  },
};

export default function DoctorPage({ setCurrentPage }) {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    
    setDoctors(mockDoctors);
  }, []);

  
  const generateSlots = (start, end, duration = 60) => {
    const slots = [];
    let currentTime = new Date(`1970-01-01T${start}:00`);
    const endTime = new Date(`1970-01-01T${end}:00`);

    while (currentTime < endTime) {
      slots.push(currentTime.toTimeString().substring(0, 5));
      currentTime.setMinutes(currentTime.getMinutes() + duration);
    }
    return slots;
  };

  const getDayOfWeekString = (dayIndex) => {
    return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIndex];
  };
  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDate(''); 
    setAvailableSlots([]); 
    setSelectedTime(''); 
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    setSelectedTime(''); 

    if (selectedDoctor && date) {
    
    
      const selectedDay = new Date(date + 'T00:00:00Z').getUTCDay();
      const daySchedule = selectedDoctor.schedule[selectedDay];

      if (daySchedule) {
    
        const allPossibleSlots = generateSlots(daySchedule.start, daySchedule.end);
        
    
        const booked = mockBookedSlots[selectedDoctor.id]?.[date] || [];

      
        const available = allPossibleSlots.filter(slot => !booked.includes(slot));
        setAvailableSlots(available);
      } else {
        setAvailableSlots([]); 
      }
    } else {
      setAvailableSlots([]);
    }
  };

  const handleBookAppointment = () => {
    if (selectedDoctor && selectedDate && selectedTime) {
      
      setCurrentPage({
        page: 'appointment',
        data: {
          doctorName: selectedDoctor.name,
          date: selectedDate,
          time: selectedTime,
          
        },
      });
    } else {
      alert('Please select a doctor, date, and time to book an appointment.');
    }
  };

  return (
    <div className="homepage-container doctor-page-container">
      <section className="doctor-selection-section">
        <h2>OUR DOCTORS</h2>
        <p>Select a doctor to view their availability and schedule an appointment.</p>

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className={`doctor-card ${selectedDoctor?.id === doctor.id ? 'selected' : ''}`}
              onClick={() => handleDoctorSelect(doctor)}
            >
              <img src={doctor.imageUrl} alt={doctor.name} />
              <h3>{doctor.name}</h3>
              <p>{doctor.specialty}</p>
            </div>
          ))}
        </div>

        {selectedDoctor && (
          <div className="availability-section">
            <h3>Availability for {selectedDoctor.name} ({selectedDoctor.specialty})</h3>
            <p className="availability-days">
              Available on: {Object.keys(selectedDoctor.schedule).map(dayIndex => 
                getDayOfWeekString(parseInt(dayIndex))
              ).join(', ')}
            </p>

            <div className="date-selector">
              <label htmlFor="appointment-date">Select Date:</label>
              <input
                type="date"
                id="appointment-date"
                value={selectedDate}
                onChange={handleDateChange}
                min={new Date().toISOString().split('T')[0]} // Prevent selecting past dates
              />
            </div>

            {selectedDate && (selectedDoctor.schedule[new Date(selectedDate + 'T00:00:00Z').getUTCDay()] ? (
                availableSlots.length > 0 ? (
                  <div>
                    <h4>Available Slots on {selectedDate}:</h4>
                    <div className="slots-container">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`slot-button ${selectedTime === slot ? 'selected' : ''}`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {selectedTime && (
                      <button className="cta-button" onClick={handleBookAppointment} style={{ marginTop: '2rem' }}>
                        Book {selectedTime} Appointment
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="info-message">No specific time slots available for {selectedDoctor.name} on {selectedDate}, though it is a working day. Please select another date.</p>
                )
              ) : selectedDate ? (
                <p className="info-message">
                  {selectedDoctor.name} is not available on this day. Please select one of their available days: 
                  {' ' + Object.keys(selectedDoctor.schedule).map(dayIndex => getDayOfWeekString(parseInt(dayIndex))).join(', ')}.
                </p>
              ) : null
            )
          }
          </div>
        )}

        <button className="back-button" onClick={() => setCurrentPage({ page: 'patient' })}>
          Back to Dashboard
        </button>
      </section>
    </div>
  );
}