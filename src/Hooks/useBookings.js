import {useEffect, useState} from 'react'
import axios from 'axios'
import { useLoader } from '../Components/Dashboard/LoaderContext'; 
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader'; 

function useBookings() {
    const [bookings, setBookings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { showLoader, hideLoader } = useLoader();     

    const fetchBookings = async () => {
      try {
        showLoader();
        const response = await axios.get(`http://localhost:5000/api/user/get-bookings?booking=${
            serviceId}`, {
          withCredentials: true
        });
  
        if (response.status === 200) {
          setBookings(response.data.bookings);
        }
      } catch (err) {
        setError(err);
        hideLoader();
      } finally {
        setLoading(false);
        hideLoader(); 
      }
    }
  return { bookings, loading, error, fetchBookings  };
}

export default useBookings
