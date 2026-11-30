import React from 'react'
import { Link } from 'react-router-dom';
import Header from './Header';
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; // Assuming you have a utility function for
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import useUserDetails from '../../Hooks/useUserDetails';

function BillingSettings() {
  return (
    <div className='bottom-space'>
    <Header />
    <ToastContainer />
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
            <Link to="/settings-billing" className="settings-tab active">Billing</Link>
            <Link to="/settings-plan" className="settings-tab">Plan</Link>
          </nav>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3 className="section-title">Billing</h3>
            <p className="section-description align-left">Manage your payment methods and billing history.</p>
          </div>

          <div className="settings-section">
          { /* Payment Method Section
            <h4 className="subsection-title">Payment Method</h4>
            <p className="subsection-description">Update your billing details and address.</p>
 */}

 <div className='current-card'>
            <div className='card-container'>
            <img src="/images/current-card.png" alt="Card" className="card-img" />
            </div>
            

 </div>
            <form id="billingForm" className="settings-form">
              <div className="subsection-heading">
                <h4 className="subsection-title">Card Details</h4>
                <p className="subsection-description">Update your billing details and address.</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cardName" className="form-label">Name on your Card</label>
                  <input type="text" id="cardName" name="cardName" className="form-input" placeholder="Enter full name on card" disabled />
                  <div className="form-message"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="expiryDate" className="form-label">Expiry</label>
                  <input type="text" id="expiryDate" name="expiryDate" className="form-input" value="" disabled placeholder="MM/YYYY" />
                  <div className="form-message"></div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="cardNumber" className="form-label">Card Number</label>
                  <input type="text" id="cardNumber" name="cardNumber" className="form-input" placeholder="8269 **** **** ****" disabled />
                  <div className="form-message"></div>
                </div>

                <div className="form-group">
                  <label htmlFor="cvv" className="form-label">CVV</label>
                  <input type="password" id="cvv" name="cvv" className="form-input" value="•••" disabled />
                  <div className="form-message"></div>
                </div>
              </div>

              <button type="button" id="addCardButton" className="button-outline-sm">
                <i className="fas fa-plus"></i>
                Add another card
              </button>

              <div className="subsection-heading">
                <h4 className="subsection-title">Contact email</h4>
                <p className="subsection-description">Where should invoices be sent?</p>
              </div>

              <div className="form-group">
                <div className="radio-group">
                  <div className="radio-item">
                    <input type="radio" id="existingEmail" name="emailPreference" value="existing" checked disabled />
                    <label htmlFor="existingEmail" className="radio-label">
                      <div>
                        <span className="radio-title">Send to the existing email</span>
                        <span className="radio-description">magdalyndim@gmail.com</span>
                      </div>
                    </label>
                  </div>
                  <div className="radio-item">
                    <input type="radio" id="alternativeEmail" name="emailPreference" value="alternative" disabled />
                    <label htmlFor="alternativeEmail" className="radio-label">Add another email address</label>
                  </div>
                </div>

                <div id="alternativeEmailContainer" className="form-group hidden">
                  <input type="email" id="alternativeEmail" name="alternativeEmail" className="form-input" placeholder="email@example.com" disabled />
                  <div className="form-message"></div>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" id="editBillingButton" className="button-primary">Edit payment information</button>
                <div className="hidden" id="billingSaveButtonGroup">
                  <button type="submit" className="button-primary">Save changes</button>
                  <button type="button" id="cancelBillingButton" className="button-outline">Cancel</button>
                </div>
              </div>
            </form>
          </div>

          <div className="settings-section">
            <h4 className="subsection-title">Billing History</h4>
            <p className="subsection-description">See the transactions you made.</p>

            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th width="50px"><input type="checkbox" className="checkbox" /></th>
                    <th>Invoice</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Tracking & Address</th>
                    <th width="50px"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><input type="checkbox" className="checkbox" /></td>
                    <td>Account Sale</td>
                    <td>Apr 14, 2024</td>
                    <td>$3,050</td>
                    <td><span className="status-badge outline">Pending</span></td>
                    <td>
                      <div className="tracking-info">
                        <div className="tracking-number">LMSB0405S75CN</div>
                        <div className="tracking-address">313 Main Road, Sunderland</div>
                      </div>
                    </td>
                    <td>
                      <button className="icon-button">
                        <i className="fas fa-ellipsis-v"></i>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td><input type="checkbox" className="checkbox" /></td>
                    <td>Account Sale</td>
                    <td>Jun 24, 2023</td>
                    <td>$1,050</td>
                    <td><span className="status-badge destructive">Cancelled</span></td>
                    <td>
                      <div className="tracking-info">
                        <div className="tracking-number">A293854035US</div>
                        <div className="tracking-address">96 Orange Road, Peterborough</div>
                      </div>
                    </td>
                    <td>
                      <button className="icon-button">
                        <i className="fas fa-ellipsis-v"></i>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td><input type="checkbox" className="checkbox" /></td>
                    <td>Netflix Subscription</td>
                    <td>Feb 28, 2024</td>
                    <td>$800</td>
                    <td><span className="status-badge secondary">Refund</span></td>
                    <td>
                      <div className="tracking-info">
                        <div className="tracking-number">353316050AUS</div>
                        <div className="tracking-address">2 New Street, Harrogate</div>
                      </div>
                    </td>
                    <td>
                      <button className="icon-button">
                        <i className="fas fa-ellipsis-v"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="info-card">
            <div className="card-icon-container orange">
              <i className="fas fa-credit-card card-icon"></i>
            </div>
            <div className="card-content">
              <h4 className="card-title">Secure payment processing</h4>
              <p className="card-description">
                All payment information is encrypted and securely processed. We never store your full credit card details on our servers. Your security is our priority.
              </p>
              <Link to="#" className="link-button">Further help?</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BillingSettings
