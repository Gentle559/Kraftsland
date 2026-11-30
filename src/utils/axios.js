// src/utils/axios.js
import axios from "axios";
import { loader } from "./loaderControl";

// Create axios instance
const axiosInstance = axios.create();

// Request Interceptor
axiosInstance.interceptors.request.use((config) => {
  loader.show(); // turn on loader
  return config;
});

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    loader.hide(); // turn off loader
    return response;
  },
  (error) => {
    loader.hide(); // also hide on error
    return Promise.reject(error);
  }
);

export default axiosInstance;
