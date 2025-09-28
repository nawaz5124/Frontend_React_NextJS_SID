import Link from "next/link"; // Ensure Next.js Link is used for internal navigation
import Layout from "../components/layout/Layout";
import Hero from "../components/ui/Hero";
import Breadcrumb from "../components/ui/Breadcrumb";
import causesContent from "../content/causes/causes.json";
import images from "../content/images.json";

export default function Causes() {
  console.log("Causes Data:", causesContent);
  console.log("Donate Button:", causesContent?.donate?.button);

  // Ensure donate button text is a string
  const donateButtonText = typeof causesContent?.donate?.button === "string" 
    ? causesContent.donate.button 
    : "Donate Now";

  return (
    <Layout>
      {/*  Hero Section */}
      <Hero 
        title={causesContent.title || "Our Causes"} 
        image={images?.hero?.causes || "/default-hero.jpg"} 
      />

      {/*  Breadcrumb Navigation */}
      <Breadcrumb path={["Causes"]} />

      {/*  Causes Grid */}
      <div className="container mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {Array.isArray(causesContent.causes) ? (
          causesContent.causes.map((cause, index) => (
            <div key={index} className="bg-white rounded shadow-lg overflow-hidden">
              
              {/*  Cause Image */}
              <img 
                src={cause.image || "/default-cause.jpg"} 
                alt={cause.title || "Cause"} 
                className="w-full h-48 object-cover"
              />

              {/*  Cause Details */}
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-0">{cause.title || "No Title"}</h2>
                <h6 className="text-xs font-semibold mb-4">{cause.subtitle || "No Subtitle"}</h6>

                {/*  Multi-line Description Fix */}
                {(cause.description || "").split("\n\n").map((paragraph, idx) => (
                  <p key={idx} className="text-gray-700 mb-4">{paragraph}</p>
                ))}
                
                {/*  Redirect ALL Buttons to the Donate Page */}
                <Link href={causesContent?.donate?.link || "/donate"} passHref>
                  <span className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition block text-center cursor-pointer">
                    {donateButtonText}
                  </span>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No causes available.</p>
        )}
      </div>

      {/*  Donate Section */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white py-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/*  Donation Information */}
          <div>
            <h2 className="text-3xl font-bold mb-4">{causesContent?.donate?.title || "Support Us"}</h2>

            {/*  Multi-line Formatting Fix */}
            {(causesContent?.donate?.description || "").split("\n\n").map((paragraph, idx) => (
              <p key={idx} className="text-lg mb-6">{paragraph}</p>
            ))}

            {/*  Donate Button - Fixed [object Object] Issue */}
            <Link href={causesContent?.donate?.link || "/donate"} passHref>
              <span className="bg-yellow-400 text-black px-6 py-3 rounded hover:bg-yellow-500 transition block text-center cursor-pointer">
                {donateButtonText}
              </span>
            </Link>
          </div>

          {/*  Donate Image */}
          <div>
            <img 
              src={images?.sections?.donate || "/default-donate.jpg"} 
              alt="Donate Now" 
              className="rounded shadow-lg"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}