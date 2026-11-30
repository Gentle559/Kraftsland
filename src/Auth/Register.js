import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './auth.css'; // We'll create this CSS file
 

const Register = () => {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    country: 'Nigeria',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    subscribeToNewsletter: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const countries = [
    'Nigeria', 'Ghana', 'South Africa', 'Kenya', 'Egypt',
    'United States', 'United Kingdom', 'Canada'
  ];

  // Validation and handler functions remain the same as previous example
  // (validateForm, handleChange, handleSubmit)
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
    if (!formData.subscribeToNewsletter) newErrors.subscribeToNewsletter = 'Suscribe to newsletters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange =  (e) => {
    const { name, value, type, checked } = e.target;
   // console.log('target:', e.target);
   // console.log('value:', e.target.value);
   // console.log(`Changing ${name} to`, type === 'checkbox' ? checked : value);
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return console.log("there has been an error");
    
    const { firstName, lastName, email, username, phone, password } = formData;
  //console.log(firstName, lastName, email, username, phone, password);

    setIsSubmitting(true);
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        username: formData.username,
        phone: formData.phone,
        password: formData.password
      });

     // console.log('Registration successful:', response.data);
//Receive email address and email type params
// 2 for email-verification, confirm email_type id from db
      // Redirect to login or dashboard
      setSuccessMessage('Registration successful! Check your email for verification link...');
 setTimeout(() => {
  navigate('/login')
}, 5000);

     
    } catch (error) {
      console.error('Registration failed:', error.response?.data || error.message);
      // Handle backend validation errors
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        alert('Registration failed. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create an account</h2>
        <p className="subtitle">Register to join Krafstland</p>
        {successMessage && (
  <div className="alert success-alert">
    {successMessage}
  </div>
)}


        <form onSubmit={handleSubmit}>

     
        <a href="http://localhost:5000/api/auth/google" className='google-auth'>
  <img src='images/Google_Icon.webp' className='google-icon' alt="Google Icon" />
  <p className='google-text'>Continue with Google</p>
</a>

      

    <div className='hr-div'>
         <hr />
         <p> Or</p> 
         <hr />
    </div>
   

  

          <div className="form-row">
            <div className="form-group">
              <label>First Name*</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Your First Name"
                className={errors.firstName ? 'error' : ''}
              />
             
              {errors.firstName && <span className="error-message">{errors.firstName}</span>}
            </div>
            
            <div className="form-group">
              <label>Last Name*</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Your Last Name"
                className={errors.lastName ? 'error' : ''}
              />
              {errors.lastName && <span className="error-message">{errors.lastName}</span>}
            </div>
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label>Email Address*</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Your Email Address"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Password Fields */}
          <div className="form-row">
            <div className="form-group">
              <label>Password*</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
            
            <div className="form-group">
              <label>Confirm Password*</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
              />
              <span>I agree with <a href="#">Privacy & Policy</a> and <a href="#">Terms & Condition</a></span>
            </label>
            {errors.agreeToTerms && <span className="error-message">{errors.agreeToTerms}</span>}
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="subscribeToNewsletter"
                checked={formData.subscribeToNewsletter}
                onChange={handleChange}
              />
              <span>I want to receive tips, newsletters and news updates from Krafstland.</span>
            </label>
            {errors.subscribeToNewsletter && <span className="error-message">{errors.subscribeToNewsletter}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-btn"
          >
            {isSubmitting ? 'Creating Account...' : 'CREATE ACCOUNT'}
          </button>

          {/* Login Link */}
          <p className="login-link">
            Already have an account?{' '}
            <button 
              type="button" 
              onClick={() => navigate('/login')}
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;