import React from 'react'
import { useLocation } from 'react-router-dom'
import '../styles.css'
import '../settings.css'
import Navbar from '../Components/Dashboard/Navbar'
import Projects from '../Components/Dashboard/Projects'
import Sidebar2 from '../Components/Dashboard/Sidebar2'
import Search2 from '../Components/Dashboard/Search2'
import Footer2 from '../Components/Dashboard/Footer2'
import UserSettings from '../Components/Dashboard/UserSettings'
import EmailSettings from '../Components/Dashboard/EmailSettings'
import PasswordSettings from '../Components/Dashboard/PasswordSettings'
import VerificationSettings from '../Components/Dashboard/VerificationSettings'
import BillingSettings from '../Components/Dashboard/BillingSettings'
import PlanSettings from '../Components/Dashboard/PlanSettings'
import { useLoader } from '../Components/Dashboard/LoaderContext';
import HeartbeatLoader from '../Components/Dashboard/HeartbeatLoader';

function Settings() {
  const location = useLocation()
  const path = location.pathname.toLowerCase()

  let RenderedComponent

  switch (path) {
    case '/settings':
      RenderedComponent = UserSettings
      break
    case '/settings-email':
      RenderedComponent = EmailSettings
      break
    case '/settings-password':
      RenderedComponent = PasswordSettings
      break
    case '/settings-verification':
      RenderedComponent = VerificationSettings
      break
    case '/settings-billing':
      RenderedComponent = BillingSettings
      break
      case '/settings-plan':
        RenderedComponent = PlanSettings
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

export default Settings
