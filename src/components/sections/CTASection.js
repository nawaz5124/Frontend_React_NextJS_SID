import Link from "next/link"; //  Import Next.js Link for navigation
import Image from "next/image"; //  Import Next.js Image for optimized loading

//  CTASection Component - Displays a Call to Action section with text and an image
export default function CTASection({ content }) {
  return (
    <section className="bg-white text-white py-16">
      {/* 
         SECTION STYLING:
        - `bg-white` → Sets the background color to white
        - `text-white` → Ensures text is white (will be overridden inside the section)
        - `py-16` → Adds 16 units of vertical padding (top & bottom)
      */}

      <div className="container mx-auto flex flex-col md:flex-row px-6">
        {/* 
           CONTAINER STYLING:
          - `container` → Ensures content remains within a centered width
          - `mx-auto` → Centers the container horizontally
          - `flex flex-col` → Stacks elements vertically (by default for mobile)
          - `md:flex-row` → Switches to a side-by-side layout on medium screens (768px+)
          - `px-6` → Adds horizontal padding of 6 units
        */}

        {/*  Left Box: Text Section */}
        <div className="w-full md:w-1/2 bg-orange-400 text-gray-900 p-8 flex flex-col justify-center items-start">
          {/* 
            🏗️ TEXT BOX STYLING:
            - `w-full` → Makes the text section take full width on mobile
            - `md:w-1/2` → Restricts it to 50% width on medium screens & above
            - `bg-orange-400` → Sets the background to a bright orange shade
            - `text-gray-900` → Sets text color to dark gray for readability
            - `p-8` → Adds 8 units of padding inside the text box
            - `flex flex-col` → Stacks elements vertically inside
            - `justify-center` → Centers text content vertically
            - `items-start` → Aligns text content to the left
          */}

          {/*  Main Quote Text */}
          <p className="text-2xl md:text-3xl font-bold">{content.text}</p>
          {/* 
            - `text-2xl` → Sets text size to 2xl (large) on mobile
            - `md:text-3xl` → Increases to 3xl on medium & larger screens
            - `font-bold` → Makes the text bold for emphasis
          */}

          {/*  Reference (Italicized) */}
          <p className="text-lg italic mt-2">{content.reference}</p>
          {/* 
            - `text-lg` → Sets text size to large
            - `italic` → Italicizes the text
            - `mt-2` → Adds top margin of 2 units for spacing
          */}

          {/*  Call to Action Button */}
          <Link
            href={content.button.link}
            className="inline-block mt-4 border-2 border-blue-500 text-blue-500 px-6 py-2 hover:bg-blue-500 hover:text-white transition"
          >
            {content.button.label}
          </Link>
          {/* 
            🏗️ BUTTON STYLING:
            - `inline-block` → Prevents full-width button
            - `mt-4` → Adds top margin of 4 units
            - `border-2 border-blue-500` → Creates a blue border with 2px thickness
            - `text-blue-500` → Sets text color to blue
            - `px-6 py-2` → Adds horizontal padding of 6 & vertical padding of 2
            - `hover:bg-blue-500 hover:text-white` → Changes background & text color on hover
            - `transition` → Enables smooth hover animation
          */}
        </div>

        {/*  Right Box: Image Section */}
        <div className="w-full md:w-1/2 h-full flex">
          {/* 
            🏗️ IMAGE BOX STYLING:
            - `w-full` → Ensures image takes full width on mobile
            - `md:w-1/2` → Restricts width to 50% on medium screens & above
            - `h-full` → Ensures the image takes up the full height of its parent
            - `flex` → Enables flexbox for consistent alignment
          */}

          <Image
            src={content.image}
            alt="CTA Section"
            layout="responsive"
            width={600}
            height={400}
            objectFit="cover"
          />
          {/* 
            🏗️ IMAGE COMPONENT STYLING:
            - `src={content.image}` → Dynamically loads the image URL from JSON
            - `alt="CTA Section"` → Provides alternative text for accessibility
            - `layout="responsive"` → Makes image adjust its size responsively
            - `width={600} height={400}` → Sets default dimensions (Next.js handles resizing)
            - `objectFit="cover"` → Ensures the image covers the entire area without stretching
          */}
        </div>
      </div>
    </section>
  );
}