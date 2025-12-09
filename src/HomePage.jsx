import React, { useState } from 'react';
import './HomePage.css';

export default function HomePage({ setCurrentPage }) {

  return (
    <div className="homepage-container">
      {/* Header */}
      <header className="homepage-header">
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#4A90E2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 5V12H19" stroke="#4A90E2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>ClinicApp</span>
        </div>
        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#appointment" onClick={(e) => { e.preventDefault(); setCurrentPage({ page: 'login' }); }}>Appointment</a>
        </nav>
        <button className="header-login-btn" onClick={() => setCurrentPage({ page: 'login' })}>
          Login / Sign Up
        </button>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Your Health, Our Priority</h1>
          <p>Providing top-tier medical services with a personal touch. Schedule your appointment today.</p>
          <a href="#appointment" className="cta-button" onClick={(e) => { e.preventDefault(); setCurrentPage({ page: 'login' }); }}>Book an Appointment</a>
        </div>
        <div className="hero-image">
          {/* Replace with your high-quality doctor image from Pexels */}
          <img src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Professional Doctor" />
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about-section">
        <div className="about-image">
           {/* Replace with your high-quality clinic image from Pexels */}
          <img src="https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Modern Clinic Interior" />
        </div>
        <div className="about-content">
          <h2>About Our Clinic</h2>
          <p>We are a team of dedicated medical professionals committed to providing the highest standard of healthcare. Our modern facility is equipped with the latest technology to ensure accurate diagnoses and effective treatments. We believe in a patient-centric approach, where your comfort and well-being are our utmost priority.</p>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="appointment-section">
        <h2>Ready to see a doctor?</h2>
        <p>Log in or sign up to schedule your appointment with one of our specialists.</p>
        <button className="cta-button" onClick={() => setCurrentPage({ page: 'login' })}>Login to Book</button>
      </section>

      {/* Footer */}
      <footer className="homepage-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span>ClinicApp</span>
            <p>&copy; 2025 ClinicApp. All rights reserved.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#appointment" onClick={(e) => { e.preventDefault(); setCurrentPage({ page: 'login' }); }}>Appointment</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage({ page: 'login' }); }}>Login</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p>123 Health St, Wellness City, 12345</p>
            <p>Email: contact@clinicapp.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
        </div>
      </footer>
    </div>
  );
}