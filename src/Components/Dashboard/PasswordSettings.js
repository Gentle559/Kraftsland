import React from 'react'
import { Link } from 'react-router-dom'
import Header from './Header'
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; 
import 'react-toastify/dist/ReactToastify.css';
import useUserDetails from '../../Hooks/useUserDetails'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useLoader } from './LoaderContext'

function PasswordSettings() {

  const { user } = useUserDetails();
  const { showLoader, hideLoader } = useLoader();
  const [userInfo, setUserInfo] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }); 

    const [postError, setPostError] = useState(false);
    const [errorText, setErrorText] = useState({
      currentPassError: '',
      newPassError: '',
      confirmPassError: '',
    });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
     
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate form inputs if necessary
    if (!userInfo.currentPassword || !userInfo.newPassword || !userInfo.confirmPassword) {
      console.error('All fields are required');
      showError('All fields are required');
      return; 
    } else if (userInfo.newPassword !== userInfo.confirmPassword) {
      console.error('New password and confirm password do not match');
      showError('Crosscheck your details');
      setErrorText ({
        currentPassError: '',
        newPassError: '',
        confirmPassError: 'New password and confirm password mismatch',
      });
      return;
    }
    else if (userInfo.newPassword.length<8) {
      console.error('New password is too short');
      showError('Crosscheck your details');
      setErrorText ({
        currentPassError: '',
        newPassError: 'New password is too short',
        confirmPassError: '',
      });
      return;
    }
    // Handle password update logic here
    //console.log('Password updated:', userInfo);
    // You can call an API to update the password
    showLoader()
    const response = await axios.post(
      'http://localhost:5000/api/user/change-password',
      {
        currentPassword: userInfo.currentPassword,
        newPassword: userInfo.newPassword,
        confirmPassword: userInfo.confirmPassword,
      },
      { withCredentials: true }
    )
    .then(response => {
      showSuccess('Password updated successfully');
     // console.log('Password updated successfully:', response.data);
      // Optionally, reset the form or show a success message
    /*  setUserInfo({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',  
      });   */
      hideLoader();
    })
    .catch(error => {
      hideLoader();
      if (error.response && error.response.data && error.response.data.message) {
        showError(error.response.data.message);
      } else {
        showError('Error changing password');
      }
      console.error('Error changing password:', error);

      // Optionally, show an error message
    });
  };
  return (
    <div className='bottom-space'>
    <Header />
      <ToastContainer />
      <div className="settings-container">
        <div className="settings-header">
          <h2 className="settings-title">Settings</h2>
          <p className="settings-description">Manage your account settings and preferences.</p>
        </div>

        <div className="settings-tabs-container">
          <nav className="settings-tabs">
            <Link to="/settings" className="settings-tab">Profile</Link>
            <Link to="/settings-password" className="settings-tab active">Password</Link>
            <Link to="/settings-email" className="settings-tab">Email</Link>
            <Link to="/settings-verification" className="settings-tab">Verification</Link>
            <Link to="/settings-billing" className="settings-tab">Billing</Link>
            <Link to="/settings-plan" className="settings-tab">Plan</Link>
          </nav>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3 className="section-title">Password</h3>
            <p className="section-description align-left">Update your password to keep your account secure.</p>
          </div>

          <form id="passwordForm" className="settings-form">
            <div className="form-group">
              <label htmlFor="currentPassword" className="form-label">Current password</label>
              <div className="password-input-container">
                <input type="password" name="currentPassword" placeholder='Enter your current password - xxxx' 
                value={userInfo.currentPassword} onChange={handleChange} className="form-input" />
                <button type="button" className="password-toggle-button">
                  <i className="fas fa-eye"></i>
                  <span className="sr-only">Show password</span>
                </button>
              </div>
              <div className="form-message">{errorText.currentPassError}</div>
            </div>

            <div className="form-group">
              <label htmlFor="newPassword" className="form-label">New password</label>
              <div className="password-input-container">
                <input type="password"  name="newPassword" 
                value={userInfo.newPassword} onChange={handleChange} placeholder='Enter new password' className="form-input" />
                <button type="button" className="password-toggle-button">
                  <i className="fas fa-eye"></i>
                  <span className="sr-only">Show password</span>
                </button>
              </div>
            
              <div className="form-message">{errorText.newPassError}</div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirm password</label>
              <div className="password-input-container">
                <input type="password"  name="confirmPassword" 
                value={userInfo.confirmPassword} onChange={handleChange} placeholder='Confirm new password' className="form-input" />
                <button type="button" className="password-toggle-button">
                  <i className="fas fa-eye"></i>
                  <span className="sr-only">Show password</span>
                </button>
              </div>
              <div className="form-message">{errorText.confirmPassError}</div>
            </div>

            <div className="form-actions">
              <button type="submit" className="button-primary" onClick={handleSubmit}>Update password</button>
            </div>
          </form>

          <div className="info-card">
            <div className="card-icon-container orange">
              <i className="fas fa-lock card-icon"></i>
            </div>
            <div className="card-content">
              <h4 className="card-title">Password security</h4>
              <p className="card-description">
                For maximum security, we recommend using a unique password that is:
              </p>
              <ul className="card-list">
                <li>At least 8 characters long</li>
                <li>Contains uppercase and lowercase letters</li>
                <li>Includes numbers and special characters</li>
                <li>Not used on any other websites</li>
              </ul>
              <Link to="#" className="link-button">Further help?</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PasswordSettings
