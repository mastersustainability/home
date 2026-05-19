import React from 'react';
import { Link } from 'react-router-dom';
import './PageStyles.css';

const Register = () => {
  return (
    <main className="page-container register-page">
      <div className="register-box glass-panel">
        <h1 className="page-title" style={{fontSize: '2.5rem', marginBottom: '8px'}}>Register</h1>
        <p className="text-secondary" style={{marginBottom: '32px'}}>Create your executive account.</p>
        
        <form className="register-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="text" placeholder="Organization" required />
          <select required defaultValue="">
            <option value="" disabled>Select Role</option>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="corporate">Corporate</option>
            <option value="individual">Individual</option>
          </select>
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Confirm Password" required />
          
          <button type="submit" className="btn-premium btn-glow" style={{marginTop: '16px'}}>Create Account</button>
        </form>
        
        <div className="back-link">
          <Link to="/">&larr; Back to Home</Link>
        </div>
      </div>
    </main>
  );
};

export default Register;
