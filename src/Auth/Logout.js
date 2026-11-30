import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const performLogout = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/auth/logout', {
          withCredentials: true
        });
        console.log('Logout successful:', response.data);

        // Clear stored data
        localStorage.clear();
        sessionStorage.clear();

        // Redirect to login
        navigate('/login');
      } catch (error) {
        console.error('Logout error:', error);
      }
    };

    performLogout();
  }, [navigate]);

  return <div></div>;
};

export default Logout;
