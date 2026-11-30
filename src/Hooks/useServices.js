// src/hooks/useUserDetails.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLoader } from '../Components/Dashboard/LoaderContext'; // Adjust the import path as necessary 
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader';

const useServices = () => {
  const [services, setServices] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { showLoader, hideLoader } = useLoader();

  const fetchServices = async () => {
    try {
      showLoader();
      const response = await axios.get('http://localhost:5000/api/user/get-services', {
        withCredentials: true
      });

      if (response.status === 200) {
        setServices(response.data.services);
      }
    } catch (err) {
      setError(err);
      hideLoader();
    } finally {
      setLoading(false);
      hideLoader(); 
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return { services, loading, error, fetchServices };
};

export default useServices  ;
