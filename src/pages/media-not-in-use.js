import { useState } from "react";
import Layout from "../components/layout/Layout";
import mediaContent from "../content/media.json"; //  Same JSON for images & videos
import Image from "next/image";
import Link from "next/link";

export default function Media() {
  const [activeTab, setActiveTab] = useState("ALL"); //  Manage active tab state

  //  Filter content based on tab selection
  const filteredItems =
    activeTab === "ALL"
      ? mediaContent.items
      : mediaContent.items.filter((item) => item.type === activeTab);

  return (
    <Layout>
      {/*  Hero Section with Background Image */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src="/images/gallery-banner.jpg" //  Placeholder, update with actual image
          alt="Gallery"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">Gallery</h1>
        </div>
      </div>

      {/*  Breadcrumb Navigation */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/media" className="hover:underline">Media</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-semibold">Gallery</span>
      </nav>

      {/*  Main Content Section */}
      <div className="container mx-auto py-12 px-6">

        {/*  Tab Navigation */}
        <div className="flex space-x-4 mb-8">
          {["ALL", "IMAGES", "VIDEOS"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded ${
                activeTab === tab
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/*  Grid Layout for Media Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow overflow-hidden relative">
              {/*  Media Thumbnail */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />

              {/*  Video Play Icon (if video) */}
              {item.type === "VIDEOS" && (
                <div className="absolute top-4 right-4 bg-white p-1 rounded-full shadow-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6 text-red-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.752 11.168l-3.197-1.599A1 1 0 0010 10.399v3.202a1 1 0 001.555.832l3.197-1.599a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z"
                    />
                  </svg>
                </div>
              )}

              {/*  Title & Description */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/*  No Results Fallback (optional) */}
        {filteredItems.length === 0 && (
          <p className="text-center text-gray-600">No items found for this category.</p>
        )}
      </div>
    </Layout>
  );
}