import React from 'react'
import { useEffect } from 'react'
import CreateProject from '../Components/Dashboard/CreateProject'
import Sidebar2 from '../Components/Dashboard/Sidebar2'
import Navbar from '../Components/Dashboard/Navbar'
import Footer2 from '../Components/Dashboard/Footer2'
import { useLoader } from '../Components/Dashboard/LoaderContext'
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader'
import MyServices from '../Components/Dashboard/MyServices'
import { useLocation } from 'react-router-dom'
function CreateService() {
  const { showLoader, hideLoader } = useLoader();

  const location = useLocation()
  const path = location.pathname.toLowerCase()

  let RenderedComponent

  switch (path) {
    case '/create-service':
      RenderedComponent = MyServices
      break
    case '/create-project':
      RenderedComponent = CreateProject
      break
    default:
      RenderedComponent = () => <div>Page not found</div>
  }
 
  return (
    <div className='app-container'>
      <HeartbeatLoader src="/images/logo/kraftsland_logo_img.png" size={120} />

    <Sidebar2 />
    
   
   <main className='main-content'>
  
   <Navbar />
   <RenderedComponent />
   <Footer2 />
   </main>
   
      
    </div>

  )
}

export default CreateService
