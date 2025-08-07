import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Login.css';
import Layout from '../components/Layout';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return setError('All fields are required');

    try {
      const res = await axios.post('http://localhost:5000/api/login', { email, password });
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('userEmail', res.data.email);
      setError('');
      setSuccess('Login successful');
      onLogin();
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
      setSuccess('');
    }
  };

  return (
    <Layout>
      <div className="auth-container">
        <h2>Login</h2>
        {error && <div className="auth-error">{error}</div>}
        {success && <div className="auth-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span onClick={() => setShowPassword(!showPassword)} className="toggle-password">
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div className="forgot-password">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit">Login</button>
        </form>

        <div className="auth-switch-wrapper">
          <p className="auth-switch-text">
            Not registered? <Link to="/register">Sign up here</Link>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
