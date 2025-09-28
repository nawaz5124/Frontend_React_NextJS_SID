import Link from "next/link"; // Importing Next.js Link for navigation
import Image from "next/image"; // Importing Next.js Image for optimized images

// CausesSection Component - Displays a grid of cause-related content
export default function CausesSection({ content = {} }) {
  //  Debug Log: Ensure Content is Loaded
  console.log("[CausesSection] Content Received:", content);
  
  //  Handle case where content is missing (Prevents application crashes)
  if (!content || !content.title || !content.items) {
    console.error("[CausesSection]  No causes data available.");
    return <p className="text-center text-red-500">No causes data available.</p>;
  }

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-6">
        {/*  SECTION TITLE */}
        <h2 className="text-3xl font-bold text-center text-gray-800 relative inline-block">
          {content.title} {/* 📝 Dynamically displays the section title from JSON */}
        </h2>

        {/*  RESPONSIVE GRID LAYOUT: 2 Columns on Large Screens, 1 Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {content.items.map((cause, index) => {
            //  Debug Log for Each Cause Item
            console.log(`[CausesSection] Cause ${index + 1}:`, cause);

            return (
              <div key={index} className="relative overflow-hidden shadow-lg rounded-lg group">
                
                {/*  CAUSE IMAGE */}
                <Image 
                  src={cause.image || "/default-image.jpg"} //  Added fallback image
                  alt={cause.title || "Cause Image"} //  Ensure alt text is provided
                  width={600} 
                  height={400} 
                  className="w-full h-[380px] object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/*  DARK OVERLAY (Enhances Readability) */}
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-opacity duration-300"></div>

                {/*  TEXT CONTENT - Title, Description, Button */}
                <div className="absolute bottom-4 left-4 text-white p-4 bg-black bg-opacity-60 rounded-md">
                  <h3 className="text-lg font-bold">{cause.title}</h3>
                  <p className="text-sm mt-1">{cause.description}</p>

                  {/*  FIX: Hardcoded URLs for now */}
                  <Link 
                    href={index === 0 ? "/causes/care-initiative" : "/causes/ciep-initiative"}  
                    className="inline-block mt-3 px-4 py-2 border border-white text-sm font-bold rounded-md hover:bg-white hover:text-black transition"
                    onClick={() => console.log(`[CausesSection] Navigating to: ${index === 0 ? "/causes/care-initiative" : "/causes/ciep-initiative"}`)}
                  >
                    {cause.button.label}
                  </Link>
                </div> {/* END of Text Content */}
              </div> 
            );
          })}
        </div> {/* END of Grid Layout */}
      </div> {/* END of Container */}
    </section>
  );
}