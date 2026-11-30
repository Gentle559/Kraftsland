import { faMagnifyingGlass, faMagnifyingGlassLocation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Search() {
  return (
    <div className='row'>
      <div className='search card'>
        <h4>Find millions of projects here</h4>
        <p> Explore different projects on the website.</p>
        <div className='search-box'>
         <div><span> <FontAwesomeIcon icon={faMagnifyingGlass} /></span>  <input type='text' placeholder='Web Desing ...' /></div>
         <div><span><FontAwesomeIcon icon={faMagnifyingGlassLocation} /></span>  <input type='text' placeholder='City, State' /></div>
            <button>Find project</button>
        </div>
        
      </div>
    </div>
  )
}

export default Search
