import { useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom'; 
import { useLoader } from '../Components/Dashboard/LoaderContext';
 
const useImageUpload = (maxImages = 1) => {
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [feedback, setFeedback] = useState({
    type: '',
    message: '',
  });

  //bring in show and hide loader from the context
  const { showLoader, hideLoader } = useLoader();

  const location = useLocation(); // to refresh the page
  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files).slice(0, maxImages);
    const validImages = files.filter(file => file.type.startsWith('image/'));
    
    //Now let's set the upload properly by image type. 
    // Let's sort them according to the type of upload
    const Imgtype= e.target.name === 'profileImage' ? 'personal' 
                  : e.target.name === 'serviceImage' ? 'service'  
                  : e.target.name === 'productImage' ? 'product'
                  : e.target.name === 'idDocument' ? 'identification'
                  : null;
    setImages(validImages);
    setPreviews(validImages.map(file => URL.createObjectURL(file)));
    
    const formData = new FormData();
    validImages.forEach((file) => {
      formData.append('images', file); // must match backend field name
      formData.append('type', Imgtype); // send the upload type to the backend
      

    });

    try {
      showLoader(); // Show loader before the request
      const response = await axios.post('http://localhost:5000/api/upload/upload-images', formData, {
        headers: {
         
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true, // if your cookie is stored in browser
      
      });

 setFeedback({
        type: 'success',
        message: 'Images uploaded successfully'
        });
      console.log('Images uploaded successfully:', response.data);
     
  hideLoader(); // Hide loader after the request
      // Optionally refresh the page or update state to reflect changes
     // window.location.reload(); // reload the page to see the changes
     
    } catch (error) {
       hideLoader(); // Hide loader after the request
       setFeedback({
        type: 'error',
        message: 'Something went wrong'
        }
      );
       hideLoader(); // Hide loader after the request
      console.error('Error uploading images:', error);
      // Optionally show toast or error UI here
    }
  };

  const resetImages = () => {
    setImages([]);
    setPreviews([]);
  };

  return {
    images,          // File[] to send or inspect
    previews,        // blob URLs to render in <img>
    handleImageChange,
    resetImages,
    feedback,
  };
};

export default useImageUpload;
