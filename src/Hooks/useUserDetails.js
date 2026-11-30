// src/hooks/useUserDetails.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLoader } from '../Components/Dashboard/LoaderContext'; // Adjust the import path as necessary 
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader';

const useUserDetails = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { showLoader, hideLoader } = useLoader();

  const fetchUserDetails = async () => {
    try {
      showLoader();
      const response = await axios.get('http://localhost:5000/api/user/profile', {
        withCredentials: true
      });

      if (response.status === 200) {
        setUser(response.data.user);
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
      hideLoader(); 
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  return { user, loading, error, fetchUserDetails };
};

export default useUserDetails;
