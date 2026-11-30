import React from 'react'
import Header from './Header';
import { Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; // Assuming you have a utility function for
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import useUserDetails from '../../Hooks/useUserDetails';
import useImageUpload  from '../../Hooks/imageUploader'; 
import { useRef, useState, useEffect } from 'react';



function VerificationSettings() {
const { user, fetchUserDetails } = useUserDetails();
   
  const [userInfo, setUserInfo] = useState({
    uploaded_doc: '',
    verified: '', 
  });

  

 useEffect(() => {
    if (user) {
      setUserInfo({
        uploaded_doc: user.id_document || null,
        verified: user.id_verified || null,
      });
    }
  }, [user]);

   console.log('User Info:', userInfo);
   //console.log(user.id_document, user.id_verified);

  const fileInputRef = useRef(null);
  const {
    images,
    previews,
    handleImageChange,
    resetImages,
    feedback,
  } = useImageUpload(1);

  useEffect(() => {
  if (feedback?.type === 'success') {
    showSuccess(feedback.message);
     fetchUserDetails();
  } else if (feedback?.type === 'error') {
    showError(feedback.message);
  }
}, [feedback]);

  const handleUploadClick = (e) => {
    e.preventDefault();
  if (fileInputRef.current) {
      fileInputRef.current.click();
    }
 
  
  };

  



  return (
    <div className='bottom-space'>

<Header />
  <ToastContainer />
      <div className="settings-container">
        <div className="settings-header">
          <h2 className="settings-title">Settings</h2>
          <p className="settings-description ">Manage your account settings and preferences.</p>
        </div>

        <div className="settings-tabs-container">
          <nav className="settings-tabs">
            <Link to="/settings" className="settings-tab">Profile</Link>
            <Link to="/settings-password" className="settings-tab">Password</Link>
            <Link to="/settings-email" className="settings-tab">Email</Link>
            <Link to="/settings-verification" className="settings-tab active">Verification</Link>
            <Link to="/settings-billing" className="settings-tab">Billing</Link>
            <Link to="/settings-plan" className="settings-tab">Plan</Link>
          </nav>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3 className="section-title">Verification</h3>
            <p className="settings-description">Verify your account to enjoy all the benefits.</p>
          </div>

          <div className="settings-section">
              <form id="verificationForm" className="settings-form">
          
          {/* Display is document hasn't been uploaded */}
          { userInfo.uploaded_doc=== null && userInfo.verified === null  
          && (    <div className="form-group ">
          <h4 className="subsection-title">Identity Verification</h4>
            <p className="subsection-description">Please upload a valid document to verify your identity.</p>
            <p className="subsection-description"><small style={{color: 'red', opacity: '.5'}}>Please note that you can only upload an image per verification session.***</small></p>
          
                <label htmlFor="idDocument" className="form-label"></label>
                <input type="file" 
                        name="idDocument" 
                        accept="image/*"
                        multiple={false} 
                        className="form-input identity-img-upload" 
                        ref={fileInputRef} 
                        
                        onChange={handleImageChange}
                        style={{ display: 'none' } }
                         />
                <div className='identity-box' onClick={handleUploadClick}>
                  <input type='text' placeholder='Upload ID Document' />
                  <button className="identity-img-btn" >Upload</button>
                </div>

                
              </div>) 
              }

              {/* Display if document has been uploaded and under review */}
              { userInfo.uploaded_doc!== null && userInfo.verified === null && (
              <div className="">
              
              <div className='document-status'>
                <img src='images/doc_reviewing.gif' alt="Uploaded Document" className="uploaded-doc-preview" />

               </div>
                  <p style={{fontSize: '1rem', fontWeight: '300' }}>We are currently reviewing your document.</p>
              </div>
              )}

        {/* Display if document has been verified successfully*/}
              { userInfo.uploaded_doc!== null && userInfo.verified=== 'verified' && (
              <div className="">
              
              <div className='document-status'>
                <img src='images/doc_verified.png' alt="Uploaded Document" className="uploaded-doc-preview" />

               </div>
                  <p style={{fontSize: '1rem', fontWeight: '300' }}>Your document has been successfully verified</p>
              </div>
              )}

                   {/* Display if document has been verification failed*/}
              { userInfo.uploaded_doc!== null && userInfo.verified === 'rejected' && (
              <div className="">
              
              <div className='document-status'>
                <img src='images/doc_denied.png' alt="Uploaded Document" className="uploaded-doc-preview" />

               </div>
                  <p style={{fontSize: '1rem', fontWeight: '300' }}>Verification failed, contact Support.</p>
              </div>
              )}


          { /* Comment out proof of address for now

              <div className="form-group">
                <label htmlFor="proofOfAddress" className="form-label">Proof of Address</label>
                <input type="file" id="proofOfAddress" name="proofOfAddress" className="form-input" />
              </div>
*/}
              {/*  
              <button type="submit" className="button-primary" >Submit Verification</button>
            */}
            </form>
          </div>

          <div className="info-card">
            <div className="card-icon-container blue">
              <i className="fas fa-shield-alt card-icon"></i>
            </div>
            <div className="card-content">
              <h4 className="card-title">Why verify?</h4>
              <p className="card-description">
                Verifying your identity helps us keep your account secure and ensures trustworthiness within our community.
              </p>
              <Link to="#" className="link-button">Learn more about verification</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VerificationSettings
