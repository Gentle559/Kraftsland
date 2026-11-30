import React, {useState} from 'react'
import portfolios from './portfolios.json';
import Header from './Header';
import truncateText from '../../Hooks/useTruncater';
import { useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
 

 
function Search3() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12; // Number of items to display per page
  
//get the portfolios from the backend
const [portfolios, setPortfolios] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);


      useEffect(() => {
    const fetchPortfolios = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/user/portfolios');
        setPortfolios(response.data.portfolios);
      } catch (err) {
        console.error('Error fetching portfolios:', err);
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolios();
  }, []);


    // Get the current items to display
    const getPagedItems = (pageNumber) => {
      const startIndex = (pageNumber - 1) * itemsPerPage;
      const endIndex = pageNumber * itemsPerPage;
      return portfolios.slice(startIndex, endIndex);
    };
  
    // Handle page changes (Previous and Next)
    const handlePageChange = (pageNumber) => {
      setCurrentPage(pageNumber);
      getPagedItems(pageNumber)
    };

    //Let's work on verified badge and time ago
    const getTimeAgo = (timestamp) => {
      const now = new Date();
      const past = new Date(timestamp);
      const diffInSeconds = Math.floor((now - past) / 1000);  
      if (diffInSeconds < 60) {
        return `${diffInSeconds} seconds ago`;  
      } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes} minutes ago`;
      } else if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours} hours ago`;
      } else {
        const days = Math.floor(diffInSeconds / 86400);
        return `${days} days ago`;
      }
    };

    //Check for id verified users
    

    // Render the items for the current page
    const renderItems = getPagedItems(currentPage);
  
    // Calculate the total number of pages
    const totalPages = Math.ceil(portfolios.length / itemsPerPage);

  return (
    <div>
      <Header />

      {/* Top Rated Artisans */}
      <section className="top-artisans">
        <h2>Top Rated </h2>
        <div className="artisans-list">
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img src="/images/Pics/Ewa.jpeg"
                alt="Ewa" />
            </div>
            <span className="artisan-name">Ewa</span>
            <span className="artisan-specialty">Fashion Designer</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Victoria Island</span>
            </div>
          </div>
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img
                src="/images/Pics/Jazzy.jpeg"
                alt="Jazzy" />
            </div>
            <span className="artisan-name">Jazzy</span>
            <span className="artisan-specialty">Music Producer</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Ikoyi</span>
            </div>
          </div>
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img
                src="/images/Pics/Ejiro.jpeg"
                alt="Ejiro" />
            </div>
            <span className="artisan-name">Ejiro</span>
            <span className="artisan-specialty">Business Consulting</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Surulere</span>
            </div>
          </div>
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img
                src="/images/Pics/jumoke.jpeg"
                alt="Jumoke" />
            </div>
            <span className="artisan-name">Jumoke</span>
            <span className="artisan-specialty">Interior Designer</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Victoria Island</span>
            </div>
          </div>
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img
                src="/images/Pics/veekee.jpeg"
                alt="Veekee" />
            </div>
            <span className="artisan-name">Veekee</span>
            <span className="artisan-specialty">Fashion Designer</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Lekki</span>
            </div>
          </div>
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img
                src="/images/Pics/Zina.jpeg"
                alt="Zina" />
            </div>
            <span className="artisan-name">Zina</span>
            <span className="artisan-specialty">Jeweller</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>surulere</span>
            </div>
          </div>
          <div className="artisan-card">
            <div className="artisan-avatar">
              <img
                src="images/Pics/Tosan.jpeg"
                alt="Tosan" />
            </div>
            <span className="artisan-name">Tosan</span>
            <span className="artisan-specialty">Cake Artistry</span>
            <div className="artisan-location">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Ikeja</span>
            </div>
          </div>
        </div>
      </section>

      {/*<!-- Search and Filters --> */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-box">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <input type="text" placeholder="Search..." />
          </div>
          <div className="location-box">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <input type="text" placeholder="City, state" />
           
          </div>
          <button className="find-crafts-btn">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="4" y1="21" x2="4" y2="14"></line>
              <line x1="4" y1="10" x2="4" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12" y2="3"></line>
              <line x1="20" y1="21" x2="20" y2="16"></line>
              <line x1="20" y1="12" x2="20" y2="3"></line>
              <line x1="1" y1="14" x2="7" y2="14"></line>
              <line x1="9" y1="8" x2="15" y2="8"></line>
              <line x1="17" y1="16" x2="23" y2="16"></line>
            </svg>
            Find Crafts
          </button>
        </div>

        <div className="results-info">
          <div className="showing-results">Showing Results (150)</div>
          <div className="sort-options">
            <span>Sort by:</span>
            <select>
              <option>Newest</option>
              <option>Oldest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating</option>
            </select>
          </div>
        </div>
      </section>
      
     {/*  <!-- Filters and Results -->*/}
      <section className="filters-results">
        <div className="filters-sidebar">
          <div className="filter-group">
            <h3>Crafts</h3>
            <button className="select-dropdown">
              Select Crafts
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
          </div>

          <div className="filter-group">
            <h3>Experience Level</h3>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input type="checkbox" name="experience" value="beginner" />
                <span className="checkbox-text">Beginner</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="experience" value="entry" />
                <span className="checkbox-text">Entry Level</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="experience" value="intermediate" />
                <span className="checkbox-text">Intermediate</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="experience" value="expert" />
                <span className="checkbox-text">Expert</span>
              </label>
            </div>
          </div>

          <div className="filter-group">
            <h3>Project Type</h3>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input type="checkbox" name="project" value="any" />
                <span className="checkbox-text">Any</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="project" value="less50k" /> 
                <span className="checkbox-text">Less than ₦50,000</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="project" value="50k-100k" />
                <span className="checkbox-text">₦50,000 to ₦100,000</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="project" value="100k-250k" />
                <span className="checkbox-text">₦100,000 to ₦250,000</span>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" name="project" value="250k+" />
                <span className="checkbox-text">₦250,000+</span>
              </label>
            </div>
          </div>
        </div>

        <div>
        <div className="results-grid">
        {renderItems.map((item) => (
    <div className="result-card" key={item.id}>
      <div className="card-header">
        <div className="card-title-area">
          <h3>{item.title}</h3>
          <div className="card-badges">
            <span className="badge">{item.skill_level}</span>
            <div className="verified-badge">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>{item.status}</span>
            </div>
            <div className="location-badge">
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{item.location}</span>
            </div>
          </div>
        </div>
        <div className="time-ago">{getTimeAgo(item.date_created)}</div>
      </div>
      <p className="card-description">{truncateText(item.description, 40)}</p>
      <div className="card-footer">
        <div className="price">₦{item.price}</div>
        <div className="requests">{item["total-requests"]} requests</div>
      </div>
      <button className="book-now-btn">Book Now</button>
      <Link to= {`/book-service?booking=${item.id}`} className="book-now-btn">Book Now</Link>
    </div>
  ))}
 
         
        </div>

        
        <div id="pagination-controls" className='pagination-control'>
        <button
            className="pagination-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages } 
        </span>
        <button
         className="pagination-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
           Next
        </button>
      </div>
        </div>
        
      </section>
      
    </div>
  )
}

export default Search3
