// src/components/Header.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/styles/header.css';
import { FaUserCircle } from 'react-icons/fa';
import GoogleTranslate from './GoogleTranslate';

const Header = () => {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true';
  const userEmail = sessionStorage.getItem('userEmail');
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/login');
  };

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="nav-brand">LawLens</Link>
        <GoogleTranslate /> {/* This will show only one dropdown */}

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          {isLoggedIn ? (
            <>
              <li className="profile-icon" onClick={() => setShowProfile(!showProfile)}>
                <FaUserCircle size={28} />
                {showProfile && (
                  <div className="profile-dropdown">
                    <p><strong>{userEmail}</strong></p>
                    <Link className="profile-link" to="/my-firs">My FIRs</Link>
                    <Link className="profile-link" to="/my-locker">My Documents</Link>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
