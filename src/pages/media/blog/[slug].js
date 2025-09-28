import { useRouter } from "next/router";
import Layout from "../../../components/layout/Layout";
import Image from "next/image";
import blogData from "../../../content/media/blog.json"; //  Import JSON Data

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  //  Find the blog post using slug
  const post = blogData.posts.find((p) => p.slug === slug);

  //  If blog not found, return 404-style message
  if (!post) {
    return (
      <Layout>
        <div className="container mx-auto text-center py-16">
          <h1 className="text-4xl font-bold text-gray-800">Post Not Found</h1>
          <p className="text-gray-600 mt-4">
            Oops! The blog post you are looking for does not exist.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* ✅ Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src={post.image || "/default-hero.jpg"}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-2xl font-bold">{post.title}</h1>
        </div>
      </div>

      {/* ✅ Blog Content */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h2>
        <p className="text-gray-600">{post.excerpt}</p>
        <p className="mt-4 text-gray-700 leading-relaxed">{post.content}</p>
      </div>
    </Layout>
  );
}