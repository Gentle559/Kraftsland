import React from 'react'
import Navbar from '../Components/Dashboard/Navbar'
import Footer2 from '../Components/Dashboard/Footer2'
import Sidebar2 from '../Components/Dashboard/Sidebar2'
import UserDashboard from '../Components/Dashboard/UserDashboard'
import { useLoader } from '../Components/Dashboard/LoaderContext';
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader';

function Dashboard() {
  
  
  return (
    <div className='app-container'>
      <HeartbeatLoader src="/images/logo/kraftsland_logo_img.png" size={120} />
    <Sidebar2 />
    
   
   <main className='main-content'>
 
   <Navbar />
   <UserDashboard />
   <Footer2 />
   </main>
   
      
    </div>
  )
}

export default Dashboard
