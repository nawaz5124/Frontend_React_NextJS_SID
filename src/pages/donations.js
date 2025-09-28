//import axiosInstance from "./config";
//import axiosInstance from "@/config";  // If using Next.js absolute imports/

//import axiosInstance from "../config";  // Adjust as per your folder structure
import axiosInstance from "@/services/config"; 

//import config from "../pages/config"; // If config.js is in src/
//import config from "@/config"; // If config.js is in the root

export default function Donations() {
  return <div>Donations Page</div>;
}
// Fetch donations
export const fetchDonations = async () => {
  try {
    const response = await axiosInstance.get("/donations");
    return response.data;
  } catch (error) {
    console.error("Error fetching donations:", error);
    throw error;
  }
};

// Add more donation-related functions if needed, e.g., createDonation, updateDonation, deleteDonation.