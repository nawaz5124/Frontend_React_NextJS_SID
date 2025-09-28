import Image from "next/image";  //  Import Next.js optimized Image component
import Layout from "../components/layout/Layout"; //  Import the page Layout component
import aboutContent from "../content/about/about.json"; //  Import JSON for About Us content
import educationContent from "../content/about/education.json"; //  Import JSON for Education Section
import parentsContent from "../content/about/parents.json"; //  Import JSON for Parents Section
import advocacyContent from "../content/about/advocacy.json"; //  Import JSON for Advocacy Section
import Link from "next/link"; //  Import Next.js Link component for navigation

export default function About() {
  return (
    <Layout>
      {/*  Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <Image 
          src="/images/about-hero.jpg"  //  Hero Image from Public folder
          alt="About Us"
          layout="fill"  //  Ensures it takes full width/height
          objectFit="cover"  //  Maintains aspect ratio without distortion
          priority  //  Ensures the image is preloaded for faster rendering
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold">{aboutContent.title}</h1>
          <p className="text-lg mt-4 max-w-2xl">{aboutContent.subtitle}</p>
        </div>
      </div>

      {/*  Breadcrumb Navigation */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-semibold">About Us</span>
      </nav>

      {/*  About Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-gray-800">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{aboutContent.sectionTitle}</h2>

        {aboutContent.content.map((paragraph, index) => (
          <p key={index} className="text-lg leading-relaxed mb-4">{paragraph}</p>
        ))}

        <p className="italic font-semibold text-lg">{aboutContent.footer}</p>
      </section>

      {/*  Education Section (Image Left, Text Right) */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full h-[400px]">
          <Image 
            src={educationContent.image} //  Image from JSON file
            alt="Education & Knowledge"
            layout="fill"
            objectFit="cover"
            className="rounded-lg shadow-md"
          />
        </div>
        <div className="bg-green-200 p-6 rounded-lg shadow-lg">
          <h3 className="text-3xl font-bold text-green-800">{educationContent.title}</h3>
          <p className="text-lg font-semibold">{educationContent.quote}</p>
          <p className="text-gray-700">- {educationContent.author}</p>
          <p className="text-lg mt-4 font-medium">{educationContent.message}</p>
          <p className="italic text-gray-900 mt-4">{educationContent.note}</p>
        </div>
      </section>

      {/*  Parents Section (Text Left, Image Right) */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="bg-orange-200 p-6 rounded-lg shadow-lg">
          <h3 className="text-3xl font-bold text-orange-800">{parentsContent.title}</h3>
          <p className="text-lg leading-relaxed">{parentsContent.description}</p>
          <p className="text-xl font-bold mt-4 text-orange-900">{parentsContent.strongMessage}</p>
        </div>
        <div className="relative w-full h-[400px]">
          <Image 
            src={parentsContent.image} //  Image from JSON file
            alt="Working with Parents"
            layout="fill"
            objectFit="cover"
            className="rounded-lg shadow-md"
          />
        </div>
      </section>

      {/*  Advocacy Section (Following Screenshot Layout) */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-gray-800">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{advocacyContent.title}</h2>
        <p className="italic text-lg mb-4">{advocacyContent.subtitle}</p>

        {advocacyContent.content.map((paragraph, index) => (
          <p key={index} className="text-lg leading-relaxed mb-4">{paragraph}</p>
        ))}

        {/*  Quotes with Green Background */}
        <div className="bg-green-300 p-4 rounded-lg mt-4">
          <p className="font-bold text-green-800">{advocacyContent.quote1}</p>
          <p className="text-sm text-gray-600">{advocacyContent.reference1}</p>
        </div>

        <p className="text-lg leading-relaxed mt-4">{advocacyContent.content[1]}</p>

        <div className="bg-green-300 p-4 rounded-lg mt-4">
          <p className="font-bold text-green-800">{advocacyContent.quote2}</p>
          <p className="text-sm text-gray-600">{advocacyContent.reference2}</p>
        </div>

        <p className="italic text-lg mt-6">{advocacyContent.endingNote}</p>

        {/*  Key Elements of Holistic Education */}
        <h3 className="text-2xl font-bold mt-6">{advocacyContent.keyElements.title}</h3>
        <ul className="list-disc ml-6 text-lg">
          {advocacyContent.keyElements.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <p className="italic text-lg mt-6">
          Camel Foundation does not allow any political activism on its platform. 
          There is zero tolerance for hate, mischief, discrimination or abuse.
        </p>
      </section>
    </Layout>
  );
}