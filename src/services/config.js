import axios from "axios";

// Define the Base URL for the API
export const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://192.168.0.23:8000/api";

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});

// Add a request interceptor
axiosInstance.interceptors.request.use((config) => {
  console.log(`Request sent to ${config.url} with data:`, config.data);
  return config;
});

// Add a response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data?.message || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;