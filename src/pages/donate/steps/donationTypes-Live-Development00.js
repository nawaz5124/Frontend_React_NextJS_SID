import Layout from "../../../components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function DonationInProgress() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src="/images/donation-inprogress.jpg" // Replace with an appropriate image
          alt="Donations Coming Soon"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">Online Donations - Under Development</h1>
        </div>
      </div>

      {/* Information Section */}
      <div className="container mx-auto py-12 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">We're Almost Ready!</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our online donation system is currently under development and will be live shortly.
          Meanwhile, you can continue supporting us by making **offline donations** to the CFT team.
        </p>

        {/*  Offline Donation Instructions */}
        <div className="mt-8 bg-cyan-200 p-6 rounded-lg shadow-lg max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800">How to Donate Offline?</h3>
          <p className="text-gray-600 mt-2">
            You can contribute directly to the **Camel Foundation Trust (CFT)** by reaching out to our team.
            For donation details, please contact us:
          </p>
          <p className="text-gray-800 font-semibold mt-4">
            📞 Call: <a href="tel:+441234567890" className="text-blue-500 hover:underline">+44 1234 567 890</a> <br />
            📧 Email: <a href="mailto:info@camelfoundation.org" className="text-blue-500 hover:underline">donations@camelfoundation.org</a>
          </p>
        </div>

        {/*  Back to Home Button */}
        <div className="mt-10">
          <Link href="/" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
            Return to Home
          </Link>
        </div>
      </div>
    </Layout>
  );
}