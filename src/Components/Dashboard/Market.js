import React, { useState, useEffect } from 'react';
import portfolios from './portfolios.json';

function Market() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  const adImages = [
    '/images/advert-board/advert-solar-1.jpg',
    '/images/advert-board/advert-tailor-1.jpg',
   '/images/advert-board/advert-cook-4.jpg',
    '/images/advert-board/advert-interior-1.jpg',
    
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdIndex((prevIndex) => (prevIndex + 1) % adImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getPagedItems = (pageNumber) => {
    const startIndex = (pageNumber - 1) * itemsPerPage;
    const endIndex = pageNumber * itemsPerPage;
    return portfolios.slice(startIndex, endIndex);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    getPagedItems(pageNumber);
  };

  const renderItems = getPagedItems(currentPage);
  const totalPages = Math.ceil(portfolios.length / itemsPerPage);

  return (
    <div>
      <header className="page-header">
        <h1>Find millions of Artisans Here!</h1>
        <p>Explore through the dashboard for new collections today.</p>
      </header>

      {/* Carousel Ad Section */}
      <section className="ad-carousel">
        <div className="carousel-container">
          <img
            src={adImages[currentAdIndex]}
            alt={`Ad ${currentAdIndex + 1}`}
            className="carousel-image"
          />
        </div>
      </section>

      {/* Search and Filters */}
      <section className="search-section">
        <div className="search-container">
          <div className="search-box">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input type="text" placeholder="Search..." />
          </div>
          <div className="location-box">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input type="text" placeholder="City, state" />
          </div>
          <button className="find-crafts-btn">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
              <line x1="1" y1="14" x2="7" y2="14" />
              <line x1="9" y1="8" x2="15" y2="8" />
              <line x1="17" y1="16" x2="23" y2="16" />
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

      {/* Filters and Results */}
      <section className="filters-results">
        <div className="filters-sidebar">
          {/* Crafts Filter */}
          <div className="filter-group">
            <h3>Crafts</h3>
            <button className="select-dropdown">
              Select Crafts
              <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>

          {/* Experience Filter */}
          <div className="filter-group">
            <h3>Experience Level</h3>
            <div className="checkbox-group">
              {['Beginner', 'Entry Level', 'Intermediate', 'Expert'].map((label, i) => (
                <label className="checkbox-label" key={i}>
                  <input type="checkbox" name="experience" value={label.toLowerCase().replace(" ", "")} />
                  <span className="checkbox-text">{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Project Type Filter */}
          <div className="filter-group">
            <h3>Project Type</h3>
            <div className="checkbox-group">
              {[
                ['Any', 'any'],
                ['Less than ₦50,000', 'less50k'],
                ['₦50,000 to ₦100,000', '50k-100k'],
                ['₦100,000 to ₦250,000', '100k-250k'],
                ['₦250,000+', '250k+'],
              ].map(([label, value], i) => (
                <label className="checkbox-label" key={i}>
                  <input type="checkbox" name="project" value={value} />
                  <span className="checkbox-text">{label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div>
          <div className="results-grid">
            {renderItems.map((item) => (
              <div className="result-card" key={item.id}>
                <div className="card-header">
                  <div className="card-title-area">
                    <h3>{item.name}</h3>
                    <div className="card-badges">
                      <span className="badge">{item.level}</span>
                      <div className="verified-badge">
                        <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{item.status}</span>
                      </div>
                      <div className="location-badge">
                        <svg className="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="time-ago">{item.time}</div>
                </div>
                <p className="card-description">{item.description}</p>
                <div className="card-footer">
                  <div className="price">₦{item.price}/{item.measurment}</div>
                  <div className="requests">{item["total-requests"]} requests</div>
                </div>
                <button className="book-now-btn">Book Now</button>
              </div>
            ))}
          </div>

          <div id="pagination-controls" className="pagination-control">
            <button
              className="pagination-btn"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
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
  );
}

export default Market;
