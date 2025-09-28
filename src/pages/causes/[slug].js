import { useRouter } from "next/router";
import Layout from "../../components/layout/Layout";
import Image from "next/image";
import causesData from "../../content/causes/causes.json"; //  Import JSON

export default function CauseDetail() {
  const router = useRouter();
  const { slug } = router.query;

  //  Debug Log: Ensure we receive a slug from the URL
  console.log("[CauseDetail] Slug from URL:", slug);

  //  Debug Log: Available Slugs in JSON
  const availableSlugs = causesData.causes.map(cause => cause.slug);
  console.log("[CauseDetail] Available Slugs:", availableSlugs);

  // Find the cause that matches the slug
  const cause = causesData.causes.find((c) => c.slug === slug);

  //  Debug Log: Ensure Matching Cause Exists
  console.log("[CauseDetail] Matching Cause:", cause);

  //  Handle case where cause is not found
  if (!cause) {
    console.error("[CauseDetail]  Cause Not Found for Slug:", slug);
    return (
      <Layout>
        <div className="container mx-auto text-center py-16">
          <h1 className="text-4xl font-bold text-gray-800">Cause Not Found</h1>
          <p className="text-gray-600 mt-4">
            Oops! The cause you are looking for does not exist.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/*  Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src={cause.image}
          alt={cause.title}
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">{cause.title}</h1>
        </div>
      </div>

      {/*  Blog Content */}
      <div className="container mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{cause.title}</h2>
        <p className="text-gray-600">{cause.subtitle}</p>
        <p className="mt-4 text-gray-700 leading-relaxed">{cause.description}</p>
      </div>
    </Layout>
  );
}