import { useState } from 'react';
import './SignUp.css';

export default function SignUp({ setCurrentPage, handleSignUp }){
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    // Pass the new user's data up to the App component
    handleSignUp({ fullName, email, password });
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h1>Sign Up page</h1>

        <div className="signup-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
            />
          </div>

          <button onClick={handleSubmit} className="signup-button">
            Sign Up
          </button>
        </div>

        <div className="signup-footer">
          Already have an account? 
          <button onClick={() => setCurrentPage({ page: 'login' })}>
            Login
          </button>
          <button onClick={() => setCurrentPage({ page: 'home' })} className="back-button">Back to Home</button>
        </div>
      </div>
    </div>
  );
}
