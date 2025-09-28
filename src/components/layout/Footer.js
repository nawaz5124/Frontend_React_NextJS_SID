import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa"; 

// Fetch WhatsApp Number from Environment Variable
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPPNUMBER;

export default function Footer() {
 // console.log("Rendering Footer");

  return (
    <footer className="bg-yellow-50 border-t border-gray-300 py-6">
      <div className="container mx-auto text-center">
        
        {/* Logo & Short Description */}
        <div className="mb-4">
          <Image
            src="/images/logo.png"
            alt="Camel Foundation"
            width={80}
            height={80}
            className="mx-auto"
          />
          <p className="text-base text-gray-600 mt-2">
            Registration no 1180968 - Camel Foundation is a UK-based international NGO providing support in developmental work through holistic education and awareness raising.
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 md:space-x-6 text-base text-gray-600 mb-4">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/causes" className="hover:underline">Our Causes</Link>
          <Link href="/about" className="hover:underline">About Us</Link>
          <Link href="/contact" className="hover:underline">Contact Us</Link>
         {/*  <Link href="/terms-of-use" className="hover:underline">Terms of Use</Link> */}
        </nav>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-6 mt-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-[#1877F2] hover:text-[#165db0] transition duration-300">
            <FaFacebook size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#1DA1F2] hover:text-[#0d81d9] transition duration-300">
            <FaTwitter size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#0A66C2] hover:text-[#08498b] transition duration-300">
            <FaLinkedin size={24} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#E4405F] hover:text-[#c22d4c] transition duration-300">
            <FaInstagram size={24} />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-[#FF0000] hover:text-[#cc0000] transition duration-300">
            <FaYoutube size={24} />
          </a>
          <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:text-[#1aa34a] transition duration-300">
            <FaWhatsapp size={24} />
          </a>
        </div>

        {/* Bottom Section - Copyright & Legal Links */}
        <div className="text-base text-gray-600 border-t border-gray-300 pt-4 mt-4">
          <p>&copy; {new Date().getFullYear()} Camel Foundation. All rights reserved. Charity No: 1180968</p>

          {/* Powered by TESOse (Clickable Link) */}
          <p className="text-gray-600 text-base mt-2">
            Powered by <a href="https://tesose.com/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">TESose</a>
          </p>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center space-x-4 md:space-x-6 mt-2">
            <Link href="/terms-of-use" className="hover:underline">Terms of Use</Link>
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/cookie-policy" className="hover:underline">Cookie Policy </Link>
            <Link href="/policy-disclaimer" className="hover:underline">Policy Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}