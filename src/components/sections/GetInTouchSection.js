import Link from "next/link"; //  Importing Next.js Link for navigation
import Image from "next/image"; //  Importing Next.js Image for optimized images

//  GetInTouchSection Component - Displays Community Engagement Cards
export default function GetInTouchSection({ content = {} }) {
  //  Error Handling: If data is missing, show a fallback message
  if (!content || !content.items) {
    return <p className="text-center text-red-500">No engagement data available.</p>;
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        
        {/*  SECTION TITLE */}
        <h2 className="text-3xl font-bold text-gray-900 text-left relative">
          {content.title} {/* 📌 Dynamic title from JSON */}
          
          {/* 🔽 Underline Effect (Optional, Uncomment to Enable) */}
          {/* <span className="block w-10 border-b-4 border-orange-500 mt-2"></span> */}
        </h2>

        {/*  GRID LAYOUT - Responsive Design */}
        {/*  1 Column on Mobile, 2 Columns on Medium+ Screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          
          {/*  LOOP THROUGH COMMUNITY ENGAGEMENT CARDS */}
          {content.items.map((item, index) => (
            <div key={index} className="relative overflow-hidden shadow-lg rounded-lg group">
              
              {/*  BACKGROUND IMAGE */}
              <Image 
                src={item.image} // 📌 Dynamic Image from JSON
                alt={item.title} // 🎯 Accessibility Improvement
                width={600} 
                height={400} 
                className="w-full h-[350px] object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/*  TRANSPARENT TEXT OVER IMAGE (NO DARK BACKGROUND) */}
              <div className="absolute bottom-4 left-4 text-white p-4">
                
                {/*  TITLE - Community Name */}
                <h3 className="text-lg font-bold">{item.title}</h3>

                {/*  DESCRIPTION - Community Details */}
                <p className="text-sm mt-2">{item.description}</p>

                {/*  BUTTONS - Multiple Call-to-Actions (CTA) */}
                <div className="mt-4 flex space-x-3">
                  {item.buttons.map((button, btnIndex) => (
                    <Link 
                      key={btnIndex} 
                      href={button.link} // 📌 Dynamic Link from JSON
                      className={`inline-block px-4 py-2 text-sm font-bold border rounded-md transition ${
                        btnIndex === 0 
                          ? "bg-green-500 text-white border-green-500 hover:bg-green-600" // ✅ Primary CTA Button
                          : "border-white text-white hover:bg-white hover:text-black" // ✅ Secondary CTA Button
                      }`}
                    >
                      {button.label} {/* 📌 Dynamic Button Label from JSON */}
                    </Link>
                  ))}
                </div>
              </div>
            </div> 
          ))}
        </div> {/* END of GRID LAYOUT */}
      </div> {/* END of Container */}
    </section>
  );
}