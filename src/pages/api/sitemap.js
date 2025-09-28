const SITE_URL = "https://www.camelfoundation.org";

export default async function handler(req, res) {
  // Define all the important static pages
  const staticPages = [
    "",
    "about",
    "causes",
    "contact",
    "privacy-policy",
    "terms-of-use",
    "policy-disclaimer",
    "cookie-policy"
  ];

  // Create the XML structure
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${staticPages
      .map((page) => `
        <url>
          <loc>${SITE_URL}/${page}</loc>
          <lastmod>${new Date().toISOString()}</lastmod>
          <priority>0.8</priority>
        </url>
      `)
      .join("")}
  </urlset>`;

  // Set response headers & return the XML
  res.setHeader("Content-Type", "text/xml");
  res.status(200).send(sitemap);
}