import axios from 'axios';

// Create an instance of axios with the base URL
const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_DEPLOY_BASEURL,
    // baseURL: import.meta.env.VITE_BACKEND_LOCAL_BASEURL,
});

// Export the Axios instance
export default api;