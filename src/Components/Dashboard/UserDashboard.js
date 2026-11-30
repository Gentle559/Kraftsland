import React from 'react';
import './UserDashboard.css';

function UserDashboard() {
  return (
    <div>
       <header className="page-header">
        <h1>Find millions of Artisans Here!</h1>
        <p>Explore through the dashboard for new collections today.</p>
      </header>

            <div className="dashboard-content">
                <section className="dashboard-section">
                    <div className="section-header">
                        <h4 className="section-title">Business Overview</h4>
                        <div className="section-actions">
                            <button className="btn btn-outline">
                                <i className="fas fa-download"></i>
                                Export Report
                            </button>
                            <div className="dropdown">
                                <button className="btn btn-outline dropdown-toggle">
                                    <i className="fas fa-calendar"></i>
                                    This Month
                                </button>
                                <div className="dropdown-menu">
                                    <div className="dropdown-item">Today</div>
                                    <div className="dropdown-item">This Week</div>
                                    <div className="dropdown-item">This Month</div>
                                    <div className="dropdown-item">Last 3 Months</div>
                                    <div className="dropdown-item">This Year</div>
                                    <div className="dropdown-item">Custom Range</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="stats-grid">
                    
                    </div>
                </section>

                <div className="dashboard-grid">
                    <section className="dashboard-section orders-section">
                        <div className="section-header">
                            <h2 className="section-title">Recent Orders</h2>
                            <div className="section-actions">
                                <button className="btn btn-primary">
                                    <i className="fas fa-plus"></i>
                                    New Order
                                </button>
                                <button className="btn btn-outline">
                                    <i className="fas fa-eye"></i>
                                    View All
                                </button>
                            </div>
                        </div>
                        <div className="orders-list">
                            
                        </div>
                    </section>

                    <section className="dashboard-section deadlines-section">
                        <div className="section-header">
                            <h2 className="section-title">Upcoming Deadlines</h2>
                            <div className="section-actions">
                                <button className="btn btn-outline">
                                    <i className="fas fa-calendar"></i>
                                    Calendar View
                                </button>
                            </div>
                        </div>
                        <div className="deadlines-list">
                          
                        </div>
                    </section>
                </div>

                <section className="dashboard-section inventory-section">
                    <div className="section-header">
                        <h2 className="section-title">Inventory Status</h2>
                        <div className="section-actions">
                            <button className="btn btn-primary">
                                <i className="fas fa-plus"></i>
                                Add Materials
                            </button>
                            <button className="btn btn-outline">
                                <i className="fas fa-sync-alt"></i>
                                Refresh
                            </button>
                        </div>
                    </div>
                    <div className="inventory-container">
                        <div className="inventory-tabs">
                            <button className="inventory-tab active" data-tab="materials">
                                <i className="fas fa-box"></i>
                                Materials
                            </button>
                            <button className="inventory-tab" data-tab="tools">
                                <i className="fas fa-tools"></i>
                                Tools & Equipment
                            </button>
                            <button className="inventory-tab" data-tab="finished">
                                <i className="fas fa-shopping-bag"></i>
                                Finished Products
                            </button>
                        </div>
                        <div className="inventory-content active" data-tab="materials">
                            <div className="inventory-header">
                                <div className="inventory-filters">
                                    <div className="filter-group">
                                        <label for="category-filter">Category:</label>
                                        <select id="category-filter" className="filter-select">
                                            <option value="all">All Categories</option>
                                            <option value="fabric">Fabric</option>
                                            <option value="leather">Leather</option>
                                            <option value="beads">Beads & Accessories</option>
                                            <option value="wood">Wood</option>
                                        </select>
                                    </div>
                                    <div className="filter-group">
                                        <label for="status-filter">Status:</label>
                                        <select id="status-filter" className="filter-select">
                                            <option value="all">All Status</option>
                                            <option value="in-stock">In Stock</option>
                                            <option value="low">Low Stock</option>
                                            <option value="critical">Critical</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="inventory-search">
                                    <input type="text" placeholder="Search materials..." className="inventory-search-input" />
                                    <button className="inventory-search-button">
                                        <i className="fas fa-search"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="inventory-table-container">
                                <table className="inventory-table">
                                    <thead>
                                        <tr>
                                            <th>Material Name</th>
                                            <th>Quantity</th>
                                            <th>Status</th>
                                            <th>Stock Level</th>
                                            <th>Price</th>
                                            <th className="text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                       
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="inventory-content" data-tab="tools">
                            <div className="inventory-header">
                                <div className="inventory-filters">
                                    <div className="filter-group">
                                        <label for="tool-category-filter">Category:</label>
                                        <select id="tool-category-filter" className="filter-select">
                                            <option value="all">All Categories</option>
                                            <option value="woodworking">Woodworking</option>
                                            <option value="textiles">Textiles</option>
                                            <option value="ceramics">Ceramics</option>
                                            <option value="metalworking">Metalworking</option>
                                        </select>
                                    </div>
                                    <div className="filter-group">
                                        <label for="tool-status-filter">Status:</label>
                                        <select id="tool-status-filter" className="filter-select">
                                            <option value="all">All Status</option>
                                            <option value="good">Good Condition</option>
                                            <option value="maintenance">Needs Maintenance</option>
                                            <option value="repair">Needs Repair</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="inventory-search">
                                    <input type="text" placeholder="Search tools..." className="inventory-search-input" />
                                    <button className="inventory-search-button">
                                        <i className="fas fa-search"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="inventory-table-container">
                                <table className="inventory-table">
                                    <thead>
                                        <tr>
                                            <th>Tool Name</th>
                                            <th>Category</th>
                                            <th>Status</th>
                                            <th>Last Maintenance</th>
                                            <th>Next Maintenance</th>
                                            <th className="text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="inventory-content" data-tab="finished">
                            <div className="empty-state">
                                <div className="empty-state-icon">
                                    <i className="fas fa-box-open"></i>
                                </div>
                                <h3 className="empty-state-title">No Finished Products</h3>
                                <p className="empty-state-description">You don't have any finished products in inventory yet. Add your completed items that are ready for sale or delivery.</p>
                                <button className="btn btn-primary">
                                    <i className="fas fa-plus"></i>
                                    Add Finished Product
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="dashboard-section messages-section">
                    <div className="section-header">
                        <h2 className="section-title">Customer Messages</h2>
                        <div className="section-actions">
                            <button className="btn btn-outline">
                                <i className="fas fa-envelope"></i>
                                View All Messages
                            </button>
                        </div>
                    </div>
                    <div className="messages-list">
                       
                    </div>
                </section>
            </div>
    </div>
  );
}

export default UserDashboard;
