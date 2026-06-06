import axios from "axios";

// Create Axios instance
const API = axios.create({
  baseURL: "http://localhost:5000/api", // 🔥 change if deployed
});

// Attach token to every request
API.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle global errors (like 401)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // 🔥 If token invalid or expired
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized - Redirecting to login");

      // Remove invalid token
      localStorage.removeItem("token");

      // Redirect to login page
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default API;