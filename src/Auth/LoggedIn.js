import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function LoggedIn() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function getUserProfile() {
      try {
        const response = await axios.get('http://localhost:5000/api/user/profile', {
          withCredentials: true
        });

        setUser(response.data.user);
     //   console.log('User profile:', response.data.user);
   
        // Set redirect conditions for use cases
        if(response.data.user.email_verified===''){
        navigate('/login')
      } if(response.data.user.email_verified==='no' &&
        response.data.user.role===null
      ){
        navigate('/role-selection')
      }  if(response.data.user.email_verified==='no' &&
        response.data.user.role!==null
      ){
        navigate('/marketplace')
      } 
      if(response.data.user.email_verified==='yes'
        && response.data.user.role===null
      ){
        navigate('/role-selection')
      } if(response.data.user.email_verified==='yes'
        && response.data.user.role==='client'
      ){
        navigate('/marketplace')
      } if(response.data.user.email_verified==='yes'
        && response.data.user.role==='artisan'
      ){
        navigate('/marketplace')
      }


      } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
       //   console.log(error.response.data.message);
        } else {
          console.log('Something went wrong while fetching your profile.');
        }
        console.error('Error fetching profile:', error);
        setError('Failed to fetch user profile');
      }
    }

    getUserProfile();
  }, []);


  return (
    <div>
      
    </div>
  );
}

export default LoggedIn;
