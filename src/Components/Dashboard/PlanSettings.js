import React from 'react'
import { Link } from 'react-router-dom'
import Header from './Header'

function PlanSettings() {
  return (
    <div className="bottom-space">

<Header />

      <div className="settings-container">
        <div className="settings-header">
          <h2 className="settings-title">Settings</h2>
          <p className="settings-description">Manage your account settings and preferences.</p>
        </div>

        <div className="settings-tabs-container">
          <nav className="settings-tabs">
            <Link to="/settings" className="settings-tab">Profile</Link>
            <Link to="/settings-password" className="settings-tab">Password</Link>
            <Link to="/settings-email" className="settings-tab">Email</Link>
            <Link to="/settings-verification" className="settings-tab">Verification</Link>
            <Link to="/settings-billing" className="settings-tab">Billing</Link>
            <Link to="/settings-plan" className="settings-tab active">Plan</Link>
          </nav>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3 className="section-title">Plan</h3>
            <p className="section-description align-left">Choose the plan that works best for you.</p>
          </div>

          <div className="plan-cards">
            <div className="plan-card current">
              <div className="plan-header">
                <div>
                  <h4 className="plan-title">Free</h4>
                  <span className="plan-badge">Current Plan</span>
                </div>
                <p className="plan-description">Basic features for individuals</p>
              </div>
              <div className="plan-content">
                <div className="plan-price">$0</div>
                <ul className="plan-features">
                  <li><i className="fas fa-check feature-icon"></i><span>Access to basic artisan listings</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Limited search functionality</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Basic profile customization</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Email support</span></li>
                </ul>
              </div>
              <div className="plan-footer">
                <button className="button-outline full-width">Current Plan</button>
              </div>
            </div>

            <div className="plan-card premium">
              <div className="plan-recommended">
                <i className="fas fa-crown"></i>
                <span>RECOMMENDED</span>
              </div>
              <div className="plan-header">
                <div>
                  <h4 className="plan-title">Premium</h4>
                  <span className="plan-badge dark">Popular</span>
                </div>
                <p className="plan-description">Advanced features for professionals</p>
              </div>
              <div className="plan-content">
                <div className="plan-price">$29<span className="plan-period">/month</span></div>
                <ul className="plan-features">
                  <li><i className="fas fa-check feature-icon"></i><span>All Free plan features</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Exclusive access to premium artisans</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Advanced search filters</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Priority customer support</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Group plan bids for your projects</span></li>
                </ul>
              </div>
              <div className="plan-footer">
                <button className="button-primary full-width">Upgrade Now</button>
              </div>
            </div>

            <div className="plan-card">
              <div className="plan-header">
                <div>
                  <h4 className="plan-title">Enterprise</h4>
                </div>
                <p className="plan-description">Custom solutions for businesses</p>
              </div>
              <div className="plan-content">
                <div className="plan-price">Custom</div>
                <ul className="plan-features">
                  <li><i className="fas fa-check feature-icon"></i><span>All Premium plan features</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Custom branding and white-labeling</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Dedicated account manager</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>API access for custom integrations</span></li>
                  <li><i className="fas fa-check feature-icon"></i><span>Bulk artisan access and management</span></li>
                </ul>
              </div>
              <div className="plan-footer">
                <button className="button-outline full-width">Contact Sales</button>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h4 className="subsection-title">Plan Comparison</h4>
            <div className="table-container">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>Free</th>
                    <th>Premium</th>
                    <th>Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="feature-name">Artisan Access</td>
                    <td>Basic</td>
                    <td>Premium</td>
                    <td>Unlimited</td>
                  </tr>
                  <tr>
                    <td className="feature-name">Search Functionality</td>
                    <td>Basic</td>
                    <td>Advanced</td>
                    <td>Custom</td>
                  </tr>
                  <tr>
                    <td className="feature-name">Customer Support</td>
                    <td>Email</td>
                    <td>Priority</td>
                    <td>Dedicated</td>
                  </tr>
                  <tr>
                    <td className="feature-name">Group Plan Bids</td>
                    <td><i className="fas fa-times cross-icon"></i></td>
                    <td><i className="fas fa-check check-icon"></i></td>
                    <td><i className="fas fa-check check-icon"></i></td>
                  </tr>
                  <tr>
                    <td className="feature-name">API Access</td>
                    <td><i className="fas fa-times cross-icon"></i></td>
                    <td><i className="fas fa-times cross-icon"></i></td>
                    <td><i className="fas fa-check check-icon"></i></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="info-card">
            <div className="card-icon-container orange">
              <i className="fas fa-info-circle card-icon"></i>
            </div>
            <div className="card-content">
              <h4 className="card-title">Need help choosing?</h4>
              <p className="card-description">
                Our team is here to help you find the right plan for your needs. Contact us for a personalized consultation and we'll guide you through the options.
              </p>
              <a href="#" className="link-button">Contact support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlanSettings
