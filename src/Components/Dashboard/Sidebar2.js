import { faUser, faUserCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import axios from 'axios'
import { useState, useEffect } from 'react'


function Sidebar2() {
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path) ? 'active' : '';

  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    
  const userDetails = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/profile', {
        withCredentials: true
      });
      if (response.status === 200) {
        //console.log(response.data)
        setFirstname(response.data.user.first_name);
        setLastname(response.data.user.last_name);
        setEmail(response.data.user.email);

        return response.data;
        
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  
  userDetails();
    
  }, []);
  return (
    <div>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <img src="/images/Pics/kraftsland text.jpg" alt="Kraftsland Logo" className="logo-img" />
        </div>

        <div className="user-info">
          <div className="user-details">
            <span className="user-badge">Pro</span>
            <span className="user-name">{firstname} {lastname}</span>
            <span className="user-email">{email}</span>
          </div>
        </div>

        <nav className="main-nav">
          <Link to="/dashboard" className={`nav-item ${isActive('/dashboard')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
            <span>Dashboard</span>
          </Link>
          <Link to="/marketplace" className={`nav-item ${isActive('/marketplace')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Marketplace</span>
          </Link>
          <Link to="/artisans" className={`nav-item ${isActive('/artisans')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <span>Find Artisans</span>
          </Link>
          <Link to="/create-service" className={`nav-item ${isActive('/create-service')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="7" width="20" height="14" rx="2"></rect>
              <path d="M16 3v4"></path>
              <path d="M8 3v4"></path>
              <path d="M2 11h20"></path>
            </svg>
            <span>Create a Service</span>
          </Link>
          <Link to="/my-requests" className={`nav-item ${isActive('/my-requests')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path>
              <rect x="9" y="3" width="6" height="4" rx="2"></rect>
              <path d="M9 14l2 2 4-4"></path>
            </svg>
            <span>My Requests</span>
          </Link>
          <Link to="/messages" className={`nav-item ${isActive('/messages')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>Message</span>
          </Link>
          <Link to="/notifications" className={`nav-item ${isActive('/notifications')}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span>Notifications</span>
          </Link>
        </nav>

        <div className="preferences">
          <h3>Preferences</h3>
          <Link to="/settings" className={`nav-item ${isActive('/settings'
          )}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33
                1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06
                a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1
                2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65
                1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51
                1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33
                1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z">
              </path>
            </svg>
            <span>Settings</span>
          </Link>
          
          <Link to="/help" className={`nav-item ${isActive('/help')}`}>
          
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 8v4"></path>
              <path d="M12 16h.01"></path>
            </svg>
            <span>Help</span>
          </Link>

             <Link to="/logout" className={`nav-item ${isActive('/help')}`}>
           <svg  className='icon' aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 12H8m12 0-4 4m4-4-4-4M9 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h2"/>
</svg>

            <span>Log out</span>
          </Link>
        </div>

        <div className="premium-plan">
          <div className="premium-header">
            <img
              src="/images/logo/kraftsland_logo_img.png"
              alt="Kraftsland Logo"
              className="premium-logo-img" />
            <h3>Premium Plan</h3>
          </div>
          <p>Get exclusive access to Artisans. Plus group plan bids for your projects.</p>
          <button className="upgrade-btn">Upgrade Now →</button>
        </div>
      </aside>
    </div>
  )
}

export default Sidebar2
