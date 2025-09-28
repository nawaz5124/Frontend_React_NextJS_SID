import Layout from "../components/layout/Layout";
import ContactForm from "../components/contact/ContactForm";
import Image from "next/image";
import Link from "next/link";

//  Environment Variables for WhatsApp
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPPNUMBER || "447879921917";
const whatsappMessage = encodeURIComponent("Assalamu Alaikum, I have an enquiry regarding Camel Foundation.");
const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

//  Google Maps Direct Link (for clickable address)
const googleMapsLink = "https://www.google.com/maps/place/6+Thornton+Rd,+Birmingham+B8+2LG,+UK/";

export default function Contact() {
  return (
    <Layout>
      {/*  Hero Section with Background Image */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <Image
          src="/images/contact-banner.jpg"
          alt="Contact Us"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">Contact Us</h1>
        </div>
      </div>

      {/*  Breadcrumb Navigation */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-semibold">Contact Us</span>
      </nav>

      {/*  Main Section - Contact Form and Details */}
      <div className="container mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/*  Import and Reuse ContactForm Here */}
        <ContactForm />

        {/*  Right Section - Contact Information & Google Map */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>

          {/*  Clickable Address (opens Google Maps in new tab) */}
          <p>
            <strong>Address:</strong>{" "}
            <a href={googleMapsLink} target="_blank" rel="noopener noreferrer" className="underline text-blue-600">
              6 Thornton Road, Birmingham, B8 2LG, UK
            </a>
          </p>

          <p><strong>Phone:</strong> <a href={`tel:+${whatsappNumber}`} className="underline">+{whatsappNumber}</a></p>
          <p><strong>Email:</strong> <a href="mailto:info@camelfoundation.org" className="underline">info@camelfoundation.org</a></p>

          {/*  WhatsApp Link */}
          <p><strong>WhatsApp:</strong> <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="underline text-green-500">Message us on WhatsApp</a></p>

          {/*  Embedded Google Map */}
          <div className="mt-4">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2381.7379156072024!2d-1.8490255!3d52.4955354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870bdbb987ac2c1%3A0x42371b1e52de6c14!2s6%20Thornton%20Rd%2C%20Birmingham%20B8%202LG%2C%20UK!5e0!3m2!1sen!2s!4v1685720343321!5m2!1sen!2s"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </Layout>
  );
}