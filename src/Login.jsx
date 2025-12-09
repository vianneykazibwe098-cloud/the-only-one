
import { useState } from 'react';
import './Login.css';
function Login({ setCurrentPage, handleLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    // Pass credentials up to the App component to handle login logic
    handleLogin({ email, password });
  };

  return (
    <div className="login-container">
      <h2>Login Page</h2>
      <form onSubmit={handleSubmit} className="login-form">
        
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="enter your email"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="enter your password"
          />
        </div>
        
        <button type="submit" className="login-button">
          Sign In
        </button>
        <div className="form-footer">
          <p>
            Don't have an account?
            <button onClick={() => setCurrentPage({ page: 'signup' })} className="link-button">
              Sign Up
            </button>
          </p>
          <button onClick={() => setCurrentPage({ page: 'home' })} className="link-button muted">
            Back to Home
          </button>
        </div>
      </form>
    </div>
  );
}
export default Login;