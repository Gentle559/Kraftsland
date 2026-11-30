import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; // Assuming you have a utility function for
import 'react-toastify/dist/ReactToastify.css';
import Header from './Header';
import axios from 'axios';
import useUserDetails from '../../Hooks/useUserDetails';
import useImageUpload  from '../../Hooks/imageUploader'; // Assuming you have a custom hook for image upload



function UserSettings() {
  const location = useLocation();
  const { user, loading, error } = useUserDetails();
  const [selectedImage, setSelectedImage] = useState(null);
  const [postError, setPostError] = useState(false);
  const [errorText, setErrorText] = useState('');


  const fileInputRef = useRef(null);
  const {
    images,
    previews,
    handleImageChange,
    resetImages,
  } = useImageUpload(1);

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
  
      
    }
  };


  const [userInfo, setUserInfo] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    address: '',
    image: '',
  });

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

  const tabs = [
    { path: '/settings', label: 'Profile' },
    { path: '/settings-password', label: 'Password' },
    { path: '/settings-email', label: 'Email' },
    { path: '/settings-verification', label: 'Verification' },
    { path: '/settings-billing', label: 'Billing' },
    { path: '/settings-plan', label: 'Plan' },
  ];

  const handleEdit = async (fieldValue, fieldName) => {
    

    console.log(`Edit clicked for value: ${fieldValue}`);
    if(fieldName==='phone_number' && fieldValue.length==11 && fieldValue===fieldValue.replace(/\D/g, '') ){
       console.log('correct phone number format');
       setPostError(false);
       setErrorText('');
      showSuccess('Phone number updated successfully');
      return; // Exit if the phone number is valid
    }
    else if(fieldName==='address' && fieldValue.length>0){
      console.log('correct address format');
      setPostError(false);
      setErrorText('');
      showSuccess('Address updated successfully');
      return; // Exit if the address is valid
    }
    else{
      console.error('Invalid phone number format');
      setPostError(true);
      setErrorText('Please enter a valid phone number');
      showError('Please enter a valid phone number');
      
    }

    
    try {
      const response = await axios.post(
        'http://localhost:5000/api/user/update',
        { [fieldName]: fieldValue },
        { withCredentials: true }
      );
      console.log('Update successful:', response.data);
    } catch (error) {
      console.error(`Error updating `, error);
    }
  };
  


/*************  ✨ Windsurf Command ⭐  *************/
  /**
   * Handles input change events from the user settings form
   * 
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event
   */
/*******  c236c7a3-cdd9-46be-a286-629f7122f9da  *******/ 
 const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
  };

  if (loading) return null;
  if (error) return <p>Error loading user info</p>;

  return (
    <div className="bottom-space">
      <Header />
      <ToastContainer />
      <div className="settings-container">
        <div className="settings-header">
          <h2 className="settings-title">Settings</h2>
          <p className="settings-description">Manage your account settings and preferences.</p>
        </div>

        <div className="settings-tabs-container">
          <nav className="settings-tabs">
            {tabs.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`settings-tab${location.pathname === path ? ' active' : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3 className="section-title">Personal info</h3>
            <p className="section-description align-left">
              Update your profile, contact details, and preferences to personalize your experience.
            </p>
          </div>

          <div className="profile-avatar-section">
            <div className="avatar-container">
              <img src={userInfo.image} alt="Profile" className="avatar-image" />
              <button className="avatar-edit-button">
                <i className="fas fa-pencil"></i>
                <span className="sr-only">Change profile picture</span>
              </button>
            </div>
            <div className="avatar-info">
              <h4 className="avatar-title">Profile picture</h4>
              <p className="avatar-description">PNG, JPEG under 15MB</p>
              <div className="avatar-buttons">
              <input
              type="file"
              accept="image/*"
              multiple={false}
              style={{ display: 'none' }}
              ref={fileInputRef}
              onChange={handleImageChange}
              name="profileImage"
            />

                <button className="button-outline-sm" onClick={handleUploadClick}>Upload image</button>
                <button className="button-outline-sm">Remove</button>
              </div>
            </div>
          </div>

          <div className="separator"></div>

          <form id="profileForm" className="settings-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName" className="form-label">First name</label>
                <input
                  type="text"
                  id="firstName"
                  name="first_name"
                  className="form-input"
                  value={userInfo.first_name}
                  disabled
                />
                <div className="form-message"></div>
              </div>
              <div className="form-group">
                <label htmlFor="lastName" className="form-label">Last name</label>
                <input
                  type="text"
                  id="lastName"
                  name="last_name"
                  className="form-input"
                  value={userInfo.last_name}
                  disabled
                />
                <div className="form-message"></div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <div className="form-input-with-button">
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={userInfo.email}
                  disabled
                />
                <button
                  type="button"
                  className="button-outline-sm change-button"
                  disabled
                  onClick={() => handleEdit(userInfo.email)}
                >
                  Change email
                </button>
              </div>
              <div className="form-message"></div>
            </div>

            <div className="form-group">
              <label htmlFor="phone_number" className="form-label">Phone number</label>
              <div className="form-input-with-button">
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  className="form-input"
                  value={userInfo.phone}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="button-outline-sm change-button"
                  onClick={() => handleEdit(userInfo.phone, 'phone_number')}
                >
                  Change phone number
                </button>
              </div>
              <div className="form-message">{errorText}</div>
            </div>

            <div className="form-group">
              <label htmlFor="address" className="form-label">Address</label>
              <div className="form-input-with-button">
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Enter your address"
                  className="form-input"
                  value={userInfo.address}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="button-outline-sm change-button"
                  onClick={() => handleEdit(userInfo.address, 'address')}
                >
                  Change address
                </button>
              </div>
              <div className="form-message"></div>
            </div>

            <div className="form-actions">
              <button type="button" id="editProfileButton" className="button-primary">
                Edit profile
              </button>
              <div className="hidden" id="saveButtonGroup">
                <button type="submit" className="button-primary">Save changes</button>
                <button type="button" id="cancelButton" className="button-outline">Cancel</button>
              </div>
            </div>
          </form>

          <div className="cards-grid">
            <div className="info-card">
              <div className="card-icon-container orange">
                <i className="fas fa-pencil card-icon"></i>
              </div>
              <div className="card-content">
                <h4 className="card-title">Editable information</h4>
                <p className="card-description">
                  You can edit your personal information and contact details. If any of this information was used for identity verification, you'll need to verify again when modifying or resetting these fields.
                </p>
                <Link to="#" className="link-button">Further help?</Link>
              </div>
            </div>

            <div className="info-card">
              <div className="card-icon-container orange">
                <i className="fas fa-plus card-icon"></i>
              </div>
              <div className="card-content">
                <h4 className="card-title">Add more information</h4>
                <p className="card-description">
                  You can add additional contact information like secondary emails, phone numbers, or alternative addresses.
                </p>
                <Link to="#" className="link-button">Further help?</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserSettings;
