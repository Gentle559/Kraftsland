import React, { useEffect } from 'react';
import '../styles.css';
import Search2 from '../Components/Dashboard/Search2';
import Sidebar2 from '../Components/Dashboard/Sidebar2';
import Navbar from '../Components/Dashboard/Navbar';
import Footer2 from '../Components/Dashboard/Footer2';
import { useLoader } from '../Components/Dashboard/LoaderContext';
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader';
import Search3 from '../Components/Dashboard/Search3';

function Artisans() {
  const { showLoader, hideLoader } = useLoader();

  /*useEffect(() => {
    const fetchData = async () => {
      try {
        showLoader();
        const response = await fetch('facebook.com'); // replace with actual URL
        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.error(error);
      } finally {
        hideLoader();
      }
    };

    fetchData();
  }, []);
*/
  return (
    <div className="app-container">
     <HeartbeatLoader src="/images/logo/kraftsland_logo_img.png" size={120} />
      <Sidebar2 />
      <main className="main-content">
     

        <Navbar />
        <Search3 />
        <Footer2 />
      </main>
    </div>
  );
}

export default Artisans;
