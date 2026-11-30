import React from 'react'
import './pickrole.css'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState('');
  const [userId, setUserId] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch currently logged-in user
    async function getUser() {
      try {
        const response = await axios.get('http://localhost:5000/api/user/profile', { withCredentials: true });
        setUserId(response.data.user.id);
 
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    }
    getUser();
  }, []);

  const handleCardClick = (role) => {
    setSelectedRole(role);
 //console.log(role, userId)
    axios.post('http://localhost:5000/api/auth/role-selection', {
      role,
      id: userId
    },
  {
    withCredentials: true,
  })
    .then(function (response) {
     // console.log(response)
       navigate('/loggedin')
    })
    .catch((error) => {
      console.log('POST ERROR:', error);
    })
    .finally(() => {
    //  console.log('POST request finished');
    });
  
  };



  return (
    <div className="pick-container">
    {/* 
    <div className='logo'>
    <img src="/images/logo/kraftsland_logo.png" alt='Kraftsland' />
    </div>
    */}
      <h1>Join as a client or artisan</h1>
      <div className="options">
        <label
          className={`card ${selectedRole === 'client' ? 'selected' : ''}`}
          onClick={() => handleCardClick('client')}
        >
          <div className="icon">💼</div>
          <div>I'm a client,<br />hiring for a project</div>
          <input
            className="radio"
            type="radio"
            name="role"
            value="client"
            checked={selectedRole === 'client'}
            readOnly
          />
        </label>

        <label
          className={`card ${selectedRole === 'artisan' ? 'selected' : ''}`}
          onClick={() => handleCardClick('artisan')}
        >
          <div className="icon">🧑‍💻</div>
          <div>I'm an artisan,<br />looking for work</div>
          <input
            className="radio"
            type="radio"
            name="role"
            value="artisan"
            checked={selectedRole === 'artisan'}
            readOnly
          />
        </label>
      </div>
    </div>
  );
}

export default RoleSelection
