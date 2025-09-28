import axios from "axios";
import { fetchAccessToken, logout } from "./authService";  // Import authentication functions
import logger from '@utils/logger';

logger.info(" Logger imported successfully in apiClient.js");

logger.info("This is an info message");
logger.error("Something went wrong!");
logger.warn("This is a warning");

//  Base API URL from environment variables
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,  //  Automatically sends cookies (including access_token)
});

/**
 *  Axios Request Interceptor
 * - Attaches necessary headers before making any API request.
 */
apiClient.interceptors.request.use(
  async (config) => {
    console.log("[API] 🔄 Sending request to:", config.url);
    
    //  Ensure token exists before proceeding
    await ensureValidToken();

    return config;
  },
  (error) => {
    console.error("[API]  Request Error:", error);
    return Promise.reject(error);
  }
);

/**
 *  Axios Response Interceptor
 * - Handles API responses, especially 401 (Unauthorized).
 * - Tries refreshing the token if a 401 error occurs.
 */
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      console.warn("[API]  Unauthorized - Attempting token refresh...");
      originalRequest._retry = true;  //  Prevents infinite loops

      const refreshed = await fetchAccessToken();
      if (refreshed) {
        console.log("[API]  Token refreshed, retrying request...");
        return apiClient(originalRequest);  //  Retry with new token
      } else {
        console.error("[API]  Token refresh failed. Logging out...");
        logout();  //  Clear cookies and redirect to login
      }
    }

    return Promise.reject(error);
  }
);

/**
 *  Ensures a valid token exists before making API calls.
 * - Calls logout first to clear any stale tokens.
 * - Then requests a new service token.
 */
async function ensureValidToken() {
  try {
    console.log("[AUTH] 🔄 Ensuring valid token token...");
    
    //  Step 1: Logout to clear any existing token
    await logout();

    //  Step 2: Request a fresh service token
    const newToken = await fetchAccessToken();
    
    if (newToken) {
      console.log("[AUTH]  Valid token obtained!");
    } else {
      console.error("[AUTH]  Could not obtain a valid token!");
    }
  } catch (error) {
    console.error("[AUTH]  Error ensuring valid token:", error);
  }
}

export default apiClient;