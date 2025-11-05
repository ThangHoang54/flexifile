import axios from 'axios';

// Create an instance of axios with the base URL
const api = axios.create({
    baseURL: "https://flexifile-backend.onrender.com",
    // baseURL: "http://localhost:8001",
});

// Export the Axios instance
export default api;