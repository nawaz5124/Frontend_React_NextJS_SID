import Link from "next/link"; // Import Next.js Link for navigation

//  CTACards Component - Displays Call to Action Cards
export default function CTACards({ content = {} }) {
    console.log("CTA Content Debug:", content); // 🔍 Debugging JSON Data

    //  If no content is available, show a fallback message
    if (!content || !content.cards) {
        return <p className="text-center text-red-500">No CTA data available.</p>;
    }

    return (
        <section className="py-16 bg-gray-100"> 
            {/* 
              🏗️ SECTION STYLING:
              - `py-16` → Adds 16 units of vertical padding (top & bottom)
              - `bg-gray-100` → Sets a light gray background for the section
            */}
            
            <div className="container mx-auto px-6">
                {/* 
                   CONTAINER STYLING:
                  - `container` → Ensures the content remains within a centered width
                  - `mx-auto` → Centers the container horizontally
                  - `px-6` → Adds horizontal padding of 6 units
                */}

                {/* Section Title */}
                <h2 className="text-3xl font-bold text-center text-gray-800">{content.title}</h2>
                {/* 
                   TITLE STYLING:
                  - `text-3xl` → Sets font size to 3xl (large text)
                  - `font-bold` → Makes the text bold
                  - `text-center` → Aligns text to center
                  - `text-gray-800` → Sets dark gray text color
                */}

                {/* CTA Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {/* 
                      🏗️ GRID LAYOUT:
                      - `grid` → Enables CSS grid layout
                      - `grid-cols-1` → Sets 1 column by default (mobile view)
                      - `md:grid-cols-3` → Changes to 3 columns on medium screens (768px+)
                      - `gap-6` → Adds spacing of 6 units between grid items
                      - `mt-10` → Adds top margin of 10 units
                    */}

                    {content.cards.map((card, index) => (
                        <div 
                            key={index} 
                            className={`p-6 rounded-lg shadow-lg text-black ${card.background} min-h-[400px] flex flex-col justify-between`}
                        >
                            {/* 
                              🏗️ CARD STYLING:
                              - `p-6` → Adds padding of 6 units inside the card
                              - `rounded-lg` → Gives the card rounded corners
                              - `shadow-lg` → Applies a large shadow effect
                              - `text-black` → Sets the text color to black
                              - `${card.background}` → Dynamically applies the background color (from JSON)
                              - `min-h-[250px]` → Ensures a minimum height of 250px for consistency
                              - `flex flex-col justify-between` → 
                                - `flex` → Enables flexbox layout
                                - `flex-col` → Stacks items vertically
                                - `justify-between` → Distributes space so that items are evenly spaced
                            */}

                            {/* 🔢 Card Number & Underline - Stick Together */}
                            <div className="flex flex-col items-start">
                                {/* 
                                  🏗️ NUMBER & UNDERLINE WRAPPER:
                                  - `flex flex-col` → Stacks number and line vertically
                                  - `items-start` → Aligns them to the left
                                */}
                                <h3 className="text-4xl font-bold">{card.id}</h3>
                                {/* 
                                  🏗️ NUMBER STYLING:
                                  - `text-4xl` → Large text for numbers
                                  - `font-bold` → Makes the number bold
                                */}
                                <hr className="mt-2 border-black w-10" />
                                {/* 
                                  🏗️ UNDERLINE STYLING:
                                  - `mt-2` → Adds margin-top of 2 units to separate from the number
                                  - `border-black` → Sets the underline color to black
                                  - `w-10` → Sets a fixed width of 10 units
                                */}
                            </div>

                            {/*  Card Title */}
                            <p className="text-lg font-semibold flex-grow">{card.title}</p>
                            {/* 
                               TITLE STYLING:
                              - `text-lg` → Sets a slightly large text size
                              - `font-semibold` → Applies semi-bold weight
                              - `flex-grow` → Allows text to expand and fill available space (pushing the button down)
                            */}

                            {/*  CTA Button */}
                            <Link 
                                href={card.link} 
                                className="inline-block mt-auto border border-black px-4 py-2 text-sm font-bold rounded-md hover:bg-black hover:text-white transition"
                            >
                                {card.button_text}
                            </Link>
                            {/* 
                               BUTTON STYLING:
                              - `inline-block` → Ensures button does not take full width
                              - `mt-auto` → Pushes button to the bottom of the card
                              - `border border-black` → Adds a black border
                              - `px-4 py-2` → Sets horizontal padding of 4 and vertical padding of 2
                              - `text-sm` → Sets small text size
                              - `font-bold` → Makes text bold
                              - `rounded-md` → Slightly rounds the button corners
                              - `hover:bg-black hover:text-white` → Changes color on hover
                              - `transition` → Enables smooth hover effect
                            */}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}