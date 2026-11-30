import { faBell, faEnvelope, faUserCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'

function Navbar() {
  const [showHide, setShowHide] = useState("hide")

  const handleClick = () => {

   setShowHide(prev=> { return prev === "hide" ? "show" : "hide"})
   console.log("clicked")
  }

  return (
    <div>
      <div className='navbar'>
        <div className='nav-logo' >
          <img
            src='/images/logo/kraftsland_logo_text.png'
            alt='kraftsland logo'
            className='logo'
            onClick={handleClick} style={{ cursor: 'pointer' }}
          />
        </div>
       

        <div className='nav-icons'>
          <FontAwesomeIcon icon={faUserCircle} />
        </div>
      </div>

      <div className={`nav-icons-menu ${showHide}`}>
        <ul>
          <li>
            <span><FontAwesomeIcon icon={faEnvelope} /></span> Messages
          </li>
          <li>
            <span><FontAwesomeIcon icon={faBell} /></span> Notifications
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar
