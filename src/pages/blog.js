import Layout from "../components/layout/Layout";
import blogContent from "../content/blog.json"; //  New JSON for blog posts
import Image from "next/image";
import Link from "next/link";

export default function Blog() {
  return (
    <Layout>
      {/*  Hero Section - Banner */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src="/images/blog-banner.jpg" //  Replace with your actual banner image
          alt="Blog"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">Blog</h1>
        </div>
      </div>

      {/*  Breadcrumb Navigation */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/media" className="hover:underline">Media</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-semibold">Blog</span>
      </nav>

      {/*  Main Content - Blog Posts Grid */}
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogContent.posts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg shadow overflow-hidden">
              {/*  Blog Post Image */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              
              {/*  Blog Post Content */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="text-blue-500 hover:underline">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/*  No Posts Fallback */}
        {blogContent.posts.length === 0 && (
          <p className="text-center text-gray-600">No blog posts available yet.</p>
        )}
      </div>
    </Layout>
  );
}