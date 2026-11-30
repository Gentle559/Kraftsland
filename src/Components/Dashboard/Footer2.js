import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faGears, faHouse, faListUl, faMagnifyingGlass, faUsers } from '@fortawesome/free-solid-svg-icons';
import { Link, useLocation } from 'react-router-dom';

function Footer2() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path) => currentPath.startsWith(path) ? 'active-icon' : '';

  return (
    <div>
      <div className='footer'>
        <Link to="/dashboard">
          <FontAwesomeIcon icon={faHouse} className={isActive('/dashboard')} />
        </Link>
        <Link to="/marketplace">
          <FontAwesomeIcon icon={faMagnifyingGlass} className={isActive('/marketplace')} />
        </Link>
        <Link to="/artisans">
          <FontAwesomeIcon icon={faUsers} className={isActive('/artisans')} />
        </Link>
        <Link to="/create-service">
          <FontAwesomeIcon icon={faListUl} className={isActive('/create-service')} />
        </Link>
        <Link to="/settings">
          <FontAwesomeIcon icon={faGears} className={isActive('/settings')} />
        </Link>
      </div>
    </div>
  )
}

export default Footer2
