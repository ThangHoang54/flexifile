import axios from 'axios';

const backendBaseUrl =
    import.meta.env.VITE_BACKEND_BASEURL ||
    import.meta.env.VITE_BACKEND_DEPLOY_BASEURL ||
    import.meta.env.VITE_BACKEND_LOCAL_BASEURL ||
    '';

// Create an instance of axios with the base URL
const api = axios.create({
    baseURL: backendBaseUrl,
});

// Export the Axios instance
export default api;
