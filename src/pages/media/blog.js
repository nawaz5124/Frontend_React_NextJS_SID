import Layout from "../../components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import blogData from "../../content/media/blog.json"; //  Import JSON data

export default function Blog() {
  return (
    <Layout>
      {/*  Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src={blogData.heroImage || "/default-hero.jpg"}
          alt="Blog"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">{blogData.title}</h1>
        </div>
      </div>

      {/* ✅ Breadcrumb */}
      <nav className="container mx-auto py-4 px-6 text-gray-600 text-sm">
        {blogData.breadcrumb.map((item, index) => (
          <span key={index}>
            {index > 0 && <span className="mx-2">›</span>}
            {index === blogData.breadcrumb.length - 1 ? (
              <span className="text-gray-800 font-semibold">{item}</span>
            ) : (
              <Link href={`/${item.toLowerCase()}`} className="hover:underline">
                {item}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* ✅ Blog Posts List */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">{blogData.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* ✅ Dynamically Load Blog Posts from JSON */}
          {blogData.posts.map((post, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* ✅ Blog Post Image */}
              <div className="w-full h-48 relative">
                <Image
                  src={post.image || "/images/default-blog.jpg"}
                  alt={post.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
              </div>

              {/* ✅ Blog Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">{post.title}</h3>
                <p className="text-gray-600 mt-2">{post.excerpt}</p>

                {/* ✅ Read More Link */}
                <Link
                  href={post.link}
                  className="inline-block mt-4 text-blue-500 hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}