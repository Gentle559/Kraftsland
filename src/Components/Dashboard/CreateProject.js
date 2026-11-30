import React, { useState, useEffect } from "react";
import lgas from "./nigerian-states.json";
import axios from "axios";
import { useLoader } from './LoaderContext';
import { ToastContainer } from 'react-toastify';
import { showError, showSuccess } from '../../utils/toastControl'; // Assuming you have a utility function for
import 'react-toastify/dist/ReactToastify.css';
import Header from './Header';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRightToBracket, faCirclePlus } from '@fortawesome/free-solid-svg-icons';

const testimonialImages = [
  {
    src: "/images/testimonial/testimonial3.jpg",
    name: "Jason Nelson - Happy Customer",
    quote: `"Avalon Memory Care was the best decision I ever made. The caring staff and wonderful friends I’ve made here have brought so much happiness into my life. - Thank You Assists!"`,
  },
  {
    src: "/images/testimonial/testimonial4.jpg",
    name: "Mary Okon - Interior Decorator",
    quote: `"This platform gave me the exposure I needed. Now I get steady clients from all over Nigeria!"`,
  },
  {
    src: "/images/testimonial/testimonial5.jpg",
    name: "Tunde Alabi - Auto Technician",
    quote: `"I never imagined I’d be able to showcase my auto repair skills so professionally. This service changed everything."`,
  },
];

const CreateProject = () => {
  const [formData, setFormData] = useState({
    title: "",
    skillLevel: "",
    description: "",
    state: "",
    lga: "",
    images: [],
  });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
const { showLoader, hideLoader } = useLoader();
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonialImages.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);
  
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      const selectedFiles = Array.from(files).slice(0, 3);
      setFormData((prev) => ({
        ...prev,
        images: selectedFiles,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        ...(name === "state" ? { lga: "" } : {}),
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, skillLevel, description, state, lga, location, images } = formData;
    if (!title || !skillLevel || !description || !state || !location || !lga || images.length === 0) {
      showError("Please fill all fields and upload at most 3 images.");
      return;
    }
    // Submit logic here
    console.log(formData);
    const data = new FormData();
    data.append("title", title);
    data.append("skillLevel", skillLevel);
    data.append("description", description);
    data.append("state", state);
    data.append("lga", lga);
    data.append("location", location);
    images.forEach((img) => data.append("images", img));

  try {
    showLoader();
      const response = await axios.post("http://localhost:5000/api/user/registerService", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true, // if your cookie is stored in browser
      });
      showSuccess("Service created successfully");
      hideLoader();
      console.log(response.data);
    } catch (error) {
      hideLoader();
      console.error(error);
      showError("Error creating service.");
    }
  };
  const stateList = Object.keys(lgas);
  const lgaList = lgas[formData.state] || [];



  return (
    <div>
    <ToastContainer />
      <header className="page-header">
        <h1>Find millions of Artisans Here!</h1>
        <p>Explore through the dashboard for new collections today.</p>
      </header>
      <div className="application-container">
        <form className="application-form" onSubmit={handleSubmit}>
          <div className="button-header">
              <div className='application-button shift-updown'>
         
             <Link to="/create-service" className="btn btn-primary">
           <FontAwesomeIcon icon={faArrowRightToBracket} />    Back to My Services
             </Link> 
        </div>
          </div>
          <h2 className="form-subheading">Enter details you would like to offer</h2>

          <div className="form-section">
            <label className="form-label">Title</label>
            <input
              className="form-input"
              placeholder="Enter title of the service you wish to render ..."
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-section">
            <label className="form-label">Skill Level</label>
            <select name="skillLevel" value={formData.skillLevel} onChange={handleChange}>
              <option value="">--- Pick your skill level ---</option>
              <option value="Entry Level">Entry Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          <div className="form-section">
            <label className="form-label">Description</label>
            <textarea
              className="cover-letter"
              placeholder="Brief description what you're offering ..."
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-section">
            <label className="form-label">State</label>
            <select name="state" value={formData.state} onChange={handleChange}>
              <option value="">--- Which State? ---</option>
              {stateList.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <div className="form-section">
            <label className="form-label">LGA</label>
            <select name="lga" value={formData.lga} onChange={handleChange}>
              <option value="">--- Choose LGA ---</option>
              {lgaList.map((lga) => (
                <option key={lga} value={lga}>{lga}</option>
              ))}
            </select>
          </div>

          <div className="form-section">
            <label className="form-label">Location:</label>
            <input
              className="form-input"
              placeholder="Your place ..."
              name="location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>


          <div className="form-section">
            <label className="form-label">Upload Images</label>
            <div className="upload-box">
              <div className="upload-icon">&#8682;</div>
              <span>
                Drag & Drop or <label className="file-link"><input type="file" name="images" accept="image/*" multiple hidden onChange={handleChange} />Choose file</label> to upload
              </span>
              <div className="file-type">JPG, JPEG, PNG (Max: 3 images)</div>
              {formData.images.length > 0 && (
                <ul style={{ marginTop: '10px', fontSize: '12px' }}>
                  {formData.images.map((file, idx) => (
                    <li key={idx}>{file.name}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="form-navigation">
          <p className="disclaimer">
            The service I'm offering is legal and appropriate.
          </p>
            <button type="submit" className="nav-btn next">Submit &rarr;</button>
          </div>

         
        </form>

        <div className="testimonial-section">
        <img
          src={testimonialImages[currentTestimonial].src}
          alt={testimonialImages[currentTestimonial].name}
          className="testimonial-img"
        />
        <div className="testimonial-box">
          <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p className="testimonial-name">{testimonialImages[currentTestimonial].name}</p>
          <p className="testimonial-quote">{testimonialImages[currentTestimonial].quote}</p>
        </div>
      </div>
            </div>
    </div>
  );
};

export default CreateProject;
