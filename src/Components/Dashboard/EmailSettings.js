import React from 'react'
import { Link } from 'react-router-dom'
import Header from './Header'
import useUserDetails from '../../Hooks/useUserDetails'
import { useEffect, useState } from 'react'
import { useLoader } from './LoaderContext'

function EmailSettings() {
  const { user } = useUserDetails();
  const { showLoader, hideLoader } = useLoader();
const [userInfo, setUserInfo] = useState({
    first_name: '', 
    last_name: '',
    email: '',
} );

    useEffect(() => {
      if (user) {
        setUserInfo({
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          email: user.email || '',
          phone: user.phone || '',
          address: user.address || '',
          image: user.image ? `http://localhost:5000/${user.image}` : '/images/Pics/user_avatar.png',
  
        });
      }
    }, [user]);
  return (
    <div className='bottom-space'>
    <Header />
      <div className="settings-container">
        <div className="settings-header">
          <h2 className="settings-title">Settings</h2>
          <p className="settings-description ">Manage your account settings and preferences.</p>
        </div>

        <div className="settings-tabs-container">
          <nav className="settings-tabs">
            <Link to="/settings" className="settings-tab">Profile</Link>
            <Link to="/settings-password" className="settings-tab">Password</Link>
            <Link to="/settings-email" className="settings-tab active">Email</Link>
            <Link to="/settings-verification" className="settings-tab">Verification</Link>
            <Link to="/settings-billing" className="settings-tab">Billing</Link>
            <Link to="/settings-plan" className="settings-tab">Plan</Link>
          </nav>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3 className="section-title">Email settings</h3>
            <p className="section-description align-left">Manage your email addresses and notification preferences.</p>
          </div>

          <form id="emailForm" className="settings-form">
            <div className="form-group">
              <label htmlFor="primaryEmail" className="form-label">Primary email</label>
              <div className="form-input-with-button">
                <input type="email" id="primaryEmail" name="primaryEmail" className="form-input" value={userInfo.email} disabled />
                <button type="button" className="button-outline-sm" id="changeEmailButton">Change email</button>
              </div>
              <p className="form-description">This is your primary email address for account notifications.</p>
              <div className="form-message"></div>
            </div>

            <div id="additionalEmailContainer" className="form-group hidden">
              <label htmlFor="additionalEmail" className="form-label">Additional email</label>
              <input type="email" id="additionalEmail" name="additionalEmail" className="form-input" disabled />
              <p className="form-description">Add a backup email address for account recovery.</p>
              <div className="form-message"></div>
            </div>

           

            <div className="form-group">
              <label className="form-label">Email preferences</label>
              <div className="radio-group">
                <div className="radio-item">
                  <input type="radio" id="primaryEmailPref" name="emailPreference" value="primary" checked disabled />
                  <label htmlFor="primaryEmailPref" className="radio-label">Send to primary email</label>
                </div>
                <div className="radio-item hidden" id="additionalEmailPrefContainer">
                  <input type="radio" id="additionalEmailPref" name="emailPreference" value="additional" disabled />
                  <label htmlFor="additionalEmailPref" className="radio-label">Send to additional email</label>
                </div>
              </div>
              <p className="form-description">Choose which email address should receive notifications.</p>
            </div>

            <div className="form-actions">
              <button type="button" id="editEmailButton" className="button-primary">Edit email settings</button>
              <div className="hidden" id="emailSaveButtonGroup">
                <button type="submit" className="button-primary">Save changes</button>
                <button type="button" id="cancelEmailButton" className="button-outline">Cancel</button>
              </div>
            </div>
          </form>

          <div className="info-card">
            <div className="card-icon-container orange">
              <i className="fas fa-envelope card-icon"></i>
            </div>
            <div className="card-content">
              <h4 className="card-title">Email verification</h4>
              <p className="card-description">
                When you change your email address, we'll send a verification link to the new address. You'll need to
                click this link to confirm ownership of the email before it becomes active on your account.
              </p>
              <Link to="#" className="link-button">Further help?</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmailSettings
