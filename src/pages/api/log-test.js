//import logger from "@/utils/logger";

export default function handler(req, res) {
  logger.info("This is a test log from the API");
  res.status(200).json({ message: "Log written successfully" });
}