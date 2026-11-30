import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; // Assuming you have a utility function for
import 'react-toastify/dist/ReactToastify.css';
import Header from './Header';
import axios from 'axios';
import useUserDetails from '../../Hooks/useUserDetails';
import useServices from '../../Hooks/useServices';
import useImageUpload  from '../../Hooks/imageUploader'; // Assuming you have a custom hook for image upload
import { useLoader } from './LoaderContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlus, faDisplay } from '@fortawesome/free-solid-svg-icons';
// Assuming you have a custom hook for toast notifications


const MyServices = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const { showLoader, hideLoader } = useLoader();
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);

const handleView = (service) => {
  setSelectedService(service);
  setShowModal(true);
};

    const {services, fetchServices} = useServices();
      const offButton= useRef(null);
    
    if (services && services.length > 0) {
        offButton.current.style.display = 'none';
    } 
return (
        <div>
        <Header />
        <ToastContainer />

      <div className="application-container">
        <div className='application-form'>
        <div className="application-header">

        <div className='application-title' >
              <h2 >Active Services</h2>
             <button className="btn btn-tertiary" ref={offButton} > 
           No active services yet.
        </button>
        
        </div>
       <div className='application-button'>
         
             <Link to="/create-project" className="btn btn-primary">
            <FontAwesomeIcon icon={faCirclePlus} />    Create Service
             </Link> 
        </div>

        </div>
       
        <div className='application-content'>
            <table className='application-table'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                   
                        <th>Location</th>
                      
                        
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
        { services?.length > 0 ? (
          services.map((service) => (
            <tr key={service.id}>
              <td>{service.id}</td>
              <td>{service.title}</td>
               
              <td>{service.state}</td>
              
              <td>
               {/*  <Link to={`/edit-service/${service.id}`} className="btn btn-secondary">View</Link> */}
                <button className="btn btn-secondary" onClick={() => handleView(service)}>
                  <FontAwesomeIcon icon={faDisplay} /> View
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6">You don't have any service yet</td>
          </tr>
        )}
      </tbody>
            </table>


<AnimatePresence>
  {showModal && selectedService && (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="modal"
        initial={{ y: "-100vh", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100vh", opacity: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
      <div className='modal-header'>
         <h3>{selectedService.title}</h3>
      </div>
       <div className='modal-body'>
       <div>
        <p><strong className='shift-right'>Description:</strong> </p>
        <p><strong className='shift-right'>Skill level:</strong> </p>
        <p><strong className='shift-right'>State:</strong> </p>
        <p><strong className='shift-right'>Location:</strong> </p>
       </div>
       <div>
        <p>{selectedService.description}</p>
          <p>{selectedService.skill_level || 'No Skill level'}</p>
            <p>{selectedService.state}</p>
           <p>{selectedService.location}</p>
             
       </div>
 
       </div>
      
      <div className='modal-footer'>
      <button className="btn btn-secondary shift-right" onClick={() => handleView(selectedService)}>
      Edit
      </button>
        <button className="btn btn-danger" onClick={() => setShowModal(false)}>
          Close
        </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

        </div>  
        

     


        </div>
      </div>


        </div>
    );
}

export default MyServices;