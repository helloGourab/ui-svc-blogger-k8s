import axios from 'axios';

// Auth Service Axios Client (Port 5000)
export const authApi = axios.create({
    baseURL: import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5000/api',
    withCredentials: true,
});

// Blog API Service Axios Client (Port 8000)
export const blogApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    withCredentials: true,
});

export default blogApi;