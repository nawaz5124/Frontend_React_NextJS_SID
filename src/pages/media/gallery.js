import Layout from "../../components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import galleryData from "../../content/media/gallery.json"; //  Import JSON data

export default function Gallery() {
  return (
    <Layout>
      {/*  Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src={galleryData.heroImage || "/default-hero.jpg"}
          alt="Gallery"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">{galleryData.title}</h1>
        </div>
      </div>

      {/*  Breadcrumb */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        {galleryData.breadcrumb.map((item, index) => (
          <span key={index}>
            {index > 0 && <span className="mx-2">›</span>}
            {index === galleryData.breadcrumb.length - 1 ? (
              <span className="text-gray-800 font-semibold">{item}</span>
            ) : (
              <Link href={`/${item.toLowerCase()}`} className="hover:underline">{item}</Link>
            )}
          </span>
        ))}
      </nav>

      {/*  Image Gallery Section */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Image Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryData.images && galleryData.images.length > 0 ? (
            galleryData.images.map((img, index) => (
              <div key={index} className="bg-white rounded-lg shadow overflow-hidden">
                <Image
                  src={img.image || "/default-placeholder.jpg"} //  Fallback image
                  alt={img.title || "Gallery Image"}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800">{img.title || "Untitled Image"}</h3>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No images available.</p>
          )}
        </div>
      </div>

      {/* ✅ Video Gallery Section */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Video Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryData.videos && galleryData.videos.length > 0 ? (
            galleryData.videos.map((video, index) => (
              <div key={index} className="bg-white rounded-lg shadow overflow-hidden">
                {/*  Check if the video is online (YouTube) or local */}
                {video.type === "online" ? (
                  <iframe
                    className="w-full h-48"
                    src={video.videoUrl}
                    title={video.title || "Video"}
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <video className="w-full h-48" controls>
                    <source src={video.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800">{video.title || "Untitled Video"}</h3>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No videos available.</p>
          )}
        </div>
      </div>
    </Layout>
  );
}