import Layout from "../../components/layout/Layout";
import Image from "next/image";
import Link from "next/link";

export default function MediaPage() {
  return (
    <Layout>
      {/* Hero Section with Background Image */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <Image
          src="/images/media-banner.jpeg" // Replace with your actual banner image path
          alt="Media Banner"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">Media</h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-semibold">Media</span>
      </nav>

      {/* Media Links Section */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Explore Our Media</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gallery Card */}
          <Link href="/media/gallery" className="block group">
            <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="/images/gallery-placeholder.png" // Replace with your actual gallery image
                alt="Gallery"
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold">Gallery</h3>
              </div>
            </div>
          </Link>

          {/* Blog Card */}
          <Link href="/media/blog" className="block group">
            <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden">
              <Image
                src="/images/gallery-placeholder.jpeg" // Replace with your actual blog image
                alt="Blog"
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold">Blog</h3>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </Layout>
  );
}