export default function handler(req, res) {
    // Extract cookies from the request headers
    const cookies = req.headers.cookie || "";
    const tokenMatch = cookies.match(/access_token=([^;]+)/);
    const accessToken = tokenMatch ? tokenMatch[1] : null;
  
    console.log(" [API] Extracted Access Token:", accessToken);
  
    if (!accessToken) {
      return res.status(401).json({ error: "Unauthorized - No Access Token" });
    }
  
    res.status(200).json({ message: "API Success!", accessToken });
  }