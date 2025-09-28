// src/utils/emailSender.js
import { API_BASE_URL } from "@/services/apiClient";

// 🚀 Only for debugging during development
if (process.env.NODE_ENV !== "production") {
  console.log(" Loaded BASE_URL from env:", API_BASE_URL);
  console.log(" Loaded RAW env:", process.env.NEXT_PUBLIC_API_BASE_URL);
}

/**
 * Sends a confirmation email after successful donation
 * @param {Object} payload - { to_email, name, amount, cause, reference }
 * @param {string} token - JWT auth token
 * @returns {Promise<Response>} fetch response
 */
export const sendDonationEmail = async ({ token, payload }) => {
  try {
    const res = await fetch(`https://camelfoundation-domaap.ngrok.app/api/send-email/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    return {
      ok: res.ok,
      ...data,
    };
  } catch (error) {
    console.error(" Email sending failed:", error);
    return { ok: false, error: error.message || "Unknown error" };
  }
};