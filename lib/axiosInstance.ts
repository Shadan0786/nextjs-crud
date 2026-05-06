import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

// Axios Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    // You could add auth headers here if needed
    console.log(`Request sent to: ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;