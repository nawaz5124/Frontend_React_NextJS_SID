import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/**
 *  Retrieve Cookie Value
 */
export const getCookie = (name) => {
  if (typeof document === "undefined") return null;

  try {
    const cookies = document.cookie.split("; ");
    for (let cookie of cookies) {
      const [cookieName, value] = cookie.split("=");
      if (cookieName.trim() === name) {
        return decodeURIComponent(value);
      }
    }
    return null;
  } catch (error) {
    console.error(` [COOKIES] Failed to read '${name}':`, error);
    return null;
  }
};

/**
 *  Fetch Access Token & Store in Cookies
 */
export const fetchAccessToken = async () => {
  console.log("📡 [AUTH] Requesting new access token...");

  try {
    const response = await axios.get(`${API_BASE_URL}/auth/service-token/`, {
      
      withCredentials: true, // Ensures cookies are sent/received
      
    });

    console.log(" [AUTH] Raw Response:", response);
    console.log("[AUTH]  Refresh Token Requested");
    console.log("[AUTH]  Response Status:", response.status);
    console.log("[AUTH]  Response Body:", response.data);
    const data = response.data;
    console.log("[AUTH]  Response Body:", data);

    if (response.status !== 200) {
      console.error(` [AUTH] Failed to get token. Status: ${response.status}`);
      return false;
    }

    const { access_token } = response.data;
    if (access_token) {
      console.log(" [AUTH] Token successfully fetched:", access_token);
      return true;
    } else {
      console.warn(" [AUTH] Token missing in response.");
      return false;
    }
  } catch (error) {
    console.error(" [AUTH] Token request failed:", error);
    return false;
  }
};

/**
 *  Logout & Clear Token
 */
export const logout = async () => {
  console.log(" [AUTH] Logging out user...");

  try {
    const response = await axios.get(`${API_BASE_URL}/auth/logout/`, {
      withCredentials: true,
    });

    console.log(" [AUTH] Logout Response:", response);

    if (response.status !== 200) {
      console.warn(" [AUTH] Logout API returned non-200 response.");
    }
  } catch (error) {
    console.error(" [AUTH] Logout failed:", error);
  }

  console.log(" [AUTH] Successfully logged out.");
};