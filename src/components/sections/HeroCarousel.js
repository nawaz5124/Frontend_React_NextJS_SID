
import React from 'react';
import Slider from "react-slick";
import Image from 'next/image';

export default function HeroCarousel() {
  // Slider settings for react-slick (controls autoplay, transitions, dots, etc.)
  const settings = {
    dots: true, // Show navigation dots at the bottom
    infinite: true, // Loop back to first slide after last
    speed: 500, // Transition speed in milliseconds
    slidesToShow: 1, // One slide visible at a time
    slidesToScroll: 1, // Scroll one slide at a time
    autoplay: true, // Automatically rotate slides
    autoplaySpeed: 3000, // Time between slide changes in milliseconds
    arrows: false, // Hide previous/next arrows (cleaner mobile UI)
  };

  // Slide data (each object represents one slide with text and image path)
  const slides = [
    { image: "/images/slide1.jpg" },
    { image: "/images/slide2.jpeg" },
    { image: "/images/slide3.jpg" },
    { image: "/images/slide4.jpg" },
  ];

  return (
    <div className="relative"> {/*  Parent container to hold the slider */}
      {/*  Slider Component (react-slick) */}
      <Slider {...settings}>
        {/*  Map through slides array and render each slide */}
        {slides.map((slide, index) => (
          <div 
            key={index} 
            className="relative h-[75vh] overflow-hidden" //  Consistent height across all devices
          >
            {/*  Fullscreen background image using next/image with 'fill' prop */}
            <Image
              src={slide.image} //  Image source from slides array
              alt={slide.text} //  Accessibility: descriptive alt text
              fill //  Makes image cover entire parent div (h-[75vh])
              style={{
                objectFit: "cover", //  Ensures image covers all space (no grey gaps)
                objectPosition: "center", //  Keeps image centered regardless of crop
              }}
              priority={index === 0} //  Preloads the first image for better performance
            />
            {/*  Dark overlay for improved text contrast */}
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>

            {/*  Centered text overlay */}
            <div className="absolute inset-0 flex items-center justify-center text-center px-4">
              <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {slide.text} {/*  Slide title text */}
              </h1>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}