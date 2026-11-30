import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './auth.css'; // We'll create this CSS file
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  

  // Validation and handler functions remain the same as previous example
  // (validateForm, handleChange, handleSubmit)
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: formData.email,
        password: formData.password
      }, {
        withCredentials: true
      });

      console.log('Login successful:', response.data);
    
    const successMsg= response.data.message
    toast.success(successMsg, {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    
      // Redirect to login or dashboard
    setTimeout(() => {
      navigate('/loggedin')
    }, 5000);
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      // Handle backend validation errors
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      //  console.log('Current Errors:', errors);

      } else {
        toast.error("Login failed. Check your credentials.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="register-container container">
      <ToastContainer /> 
      <div className="register-card">
        <h2>Log In</h2>
        <p className="subtitle">Login to continue with Krafstland</p>
        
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
            
 


          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-btn"
          >
            {isSubmitting ? 'Logging In...' : 'LOG IN'}
          </button>

          {/* Login Link */}
          <p className="login-link">
            Create an account?{' '}
            <button 
              type="button" 
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;