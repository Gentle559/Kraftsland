import React from 'react'
import { useEffect } from 'react'
import CreateProject from '../Components/Dashboard/CreateProject'
import Sidebar2 from '../Components/Dashboard/Sidebar2'
import Navbar from '../Components/Dashboard/Navbar'
import Footer2 from '../Components/Dashboard/Footer2'
import { useLoader } from '../Components/Dashboard/LoaderContext'
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader'

import { useLocation } from 'react-router-dom'
import BookingService from '../Components/Dashboard/BookingService'
function BookService() {
  return (
       <div className='app-container'>
      <HeartbeatLoader src="/images/logo/kraftsland_logo_img.png" size={120} />

    <Sidebar2 />
    
   
   <main className='main-content'>
  
   <Navbar />
   <BookingService />
   <Footer2 />
   </main>
   
      
    </div>
  )
}

export default BookService
