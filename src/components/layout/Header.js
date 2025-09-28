import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMediaDropdownOpen, setIsMediaDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

    // Add scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

  window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white text-black shadow-md" : "bg-transparent text-white"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6">

        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold">
          <Link href="/">Camel Foundation</Link>
        </h1>

        {/* Hamburger for Mobile */}
        <button
          className="block md:hidden text-white focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link href="/" className="hover:underline">HOME</Link>
          <Link href="/about" className="hover:underline">ABOUT</Link>
          <Link href="/causes" className="hover:underline">CAUSES</Link>
        {/*  <Link href="/events" className="hover:underline">EVENTS</Link> */}

          {/* Media Menu with Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setIsMediaDropdownOpen(true)}
            onMouseLeave={() => setIsMediaDropdownOpen(false)}
          >
            {/* Parent Link can be clickable if needed */}
            <Link href="/media" className="hover:underline">MEDIA</Link>

            {isMediaDropdownOpen && (
              <div className="absolute left-0 top-full mt-1 z-50">
              {/*  <Link href="/media/gallery" className="block text-white hover:underline">Gallery</Link>*/}
              {/*  <Link href="/media/blog" className="block text-white hover:underline">Blog</Link>*/}
              </div>
            )}
          </div>

          <Link href="/contact" className="hover:underline">CONTACT</Link>
          <Link href="/donate" className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 transition">
            DONATE
          </Link>
          <Link href="/volunteer" className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500 transition">
            VOLUNTEER
          </Link>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-gray-900 bg-opacity-90 text-white shadow-lg md:hidden">
            <nav className="flex flex-col items-center space-y-4 py-6">
              <Link href="/" className="hover:underline" onClick={() => setIsMenuOpen(false)}>HOME</Link>
              <Link href="/about" className="hover:underline" onClick={() => setIsMenuOpen(false)}>ABOUT</Link>
              <Link href="/causes" className="hover:underline" onClick={() => setIsMenuOpen(false)}>CAUSES</Link>
              <Link href="/events" className="hover:underline" onClick={() => setIsMenuOpen(false)}>EVENTS</Link>
              <Link href="/media/gallery" className="hover:underline" onClick={() => setIsMenuOpen(false)}>GALLERY</Link>
              <Link href="/media/blog" className="hover:underline" onClick={() => setIsMenuOpen(false)}>BLOG</Link>
              <Link href="/contact" className="hover:underline" onClick={() => setIsMenuOpen(false)}>CONTACT</Link>
              <Link href="/donate" className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500" onClick={() => setIsMenuOpen(false)}>DONATE</Link>
              <Link href="/volunteer" className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-500" onClick={() => setIsMenuOpen(false)}>VOLUNTEER</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}