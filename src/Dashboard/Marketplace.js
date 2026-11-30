import React from 'react'
import { useEffect } from 'react'
import '../styles.css'
import Navbar from '../Components/Dashboard/Navbar'
import Projects from '../Components/Dashboard/Projects'
import Sidebar2 from '../Components/Dashboard/Sidebar2'
import Search2 from '../Components/Dashboard/Search2'
import Footer2 from '../Components/Dashboard/Footer2'
import Market from '../Components/Dashboard/Market'
import { useLoader } from '../Components/Dashboard/LoaderContext'
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader'


function Marketplace() {
    

  
  return (
    <div className='app-container'>
      <HeartbeatLoader src="/images/logo/kraftsland_logo_img.png" size={120} />
    <Sidebar2 />
    
   
   <main className='main-content'>
 
   <Navbar />
   <Market />
   <Footer2 />
   </main>
   
      
    </div>
  )
}

export default Marketplace
