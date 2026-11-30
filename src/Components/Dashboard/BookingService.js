import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLoader } from './LoaderContext';
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; // Assuming you have a utility function for
import 'react-toastify/dist/ReactToastify.css';
import Header from './Header';
import useUserDetails from '../../Hooks/useUserDetails';
import useServices from '../../Hooks/useServices';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightToBracket, faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { useSearchParams } from "react-router-dom";


function BookingService() {
const [searchParams] = useSearchParams();
const serviceId = searchParams.get("booking");
const [serviceDetails, setServiceDetails] = useState(null);
const { showLoader, hideLoader } = useLoader(); 



useEffect(() => {
  if (!serviceId) return;

  // fetch data using axios 
  const fetchServiceDetails = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/user/get-bookings?booking=${serviceId}`, {
        withCredentials: true
      });
      if (response.status === 200) {
       // console.log("Service details:", response.data);
        // You can set the fetched data to state here
        setServiceDetails(response.data.bookings[0]);
      }
    } catch (error) {
      console.error("Error fetching service details:", error);
    }
  };



  fetchServiceDetails();  

}, [serviceId]);

//use React router to get service ID from URL
//console.log("Booking service ID:", serviceId);
//console.log("images", serviceDetails?.images);  
const images = serviceDetails?.images
  ? (Array.isArray(serviceDetails.images)
      ? serviceDetails.images
      : serviceDetails.images.split(","))
      .map(img => `http://localhost:5000/${img.trim()}`)
  : [];



  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };


  return (
    <div>
      <ToastContainer />
      <Header />
      <div className="application-container">
        <div className='application-form'>
          <div className="application-header">
            <div className='application-title' >
              <h2 >Book Service</h2>
            </div>
          </div>
          <div className="application-body">
            {/* Your booking form or service details go here */}
            <p>Service booking functionality will be implemented here.</p>
      <div className="booking-row">
              
               
              <div className="booking-jumbotron">
                <button className="slider-btn left" onClick={prev}>
                  ‹
                </button>

             {images.length > 0 && (
  <img
    src={images[currentIndex]}
    alt="Service"
    className="slider-image"
  />
)}

                <button className="slider-btn right" onClick={next}>
                  ›
                </button>
              </div>

              {/* COL 2 — 30% PROFILE */}
              <div className="booking-details">
                <div className="book-profile-card">
                <div className="book-profile-container">
                  <img
                    src="/images/Pics/user_avatar.png"
                    alt="Provider"
                    className="book-profile-avatar"
                  /></div>
                  <h3>{serviceDetails?.title}</h3>
            
                  
                  <div className="card-badge-section">
                   <div className="card-badges">
                   
            <span className="badge">Verified</span>
            <div className="verified-badge">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>ID Verified</span>
            </div>
          </div>

          
                  </div>
                        <p className="book-profile-role">Verified Professional</p>
                  <div className="book-profile-meta">
                    <span>⭐ 4.9 Rating</span>
                    <span>•</span>
                    <span>120+ Jobs</span>
                  </div>

                  <button className="book-btn">
                    Continue Booking
                  </button>
                </div>
              </div>

           </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingService
