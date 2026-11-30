import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faGears, faHouse, faListUl, faMagnifyingGlass, faUsers } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div>
      <div className='sidebar'>
      <div className='sidebar-header'>
     <img src='images/logo/kraftsland_logo_text.png' className='sidebar-logo' />
      </div>
      <div className='sidebar-header sidebar-row'>
      <img src='/images/users/user2.jpeg' className='img-round' />
      <div>
        <h6>Okemutie John</h6>
        <p>okemutie@gmail.com</p>
      </div>
      <FontAwesomeIcon icon={faCaretDown} />
      </div>
        <ul>
          <li><Link to="/dashboard"><FontAwesomeIcon icon={faHouse} /></Link></li>
          <li><Link to="/search"><FontAwesomeIcon icon={faMagnifyingGlass} /></Link></li>
          <li><Link to="/users"><FontAwesomeIcon icon={faUsers} /></Link></li>
          <li><Link to="/lists"><FontAwesomeIcon icon={faListUl} /></Link></li>
          <li><Link to="/settings"><FontAwesomeIcon icon={faGears} /></Link></li>
        </ul>
      </div>

      <div className='footer'>
        <Link to="/dashboard"><FontAwesomeIcon icon={faHouse} /></Link>
        <Link to="/search"><FontAwesomeIcon icon={faMagnifyingGlass} /></Link>
        <Link to="/users"><FontAwesomeIcon icon={faUsers} /></Link>
        <Link to="/lists"><FontAwesomeIcon icon={faListUl} /></Link>
        <Link to="/settings"><FontAwesomeIcon icon={faGears} /></Link>
      </div>
    </div>
  );
}

export default Sidebar;
