import Layout from "../components/layout/Layout";
import Hero from "../components/ui/Hero";
import SeoMeta from "../components/common/SeoMeta";  // Reusable SEO Component

export default function TermsOfUse() {
  return (
    <Layout>

      {/* Use SeoMeta with custom values */}
      <SeoMeta
        title="Terms of Use | Camel Foundation"
        description="Read the Terms of Use for Camel Foundation. Learn about website usage policies and legal guidelines."
        keywords="terms of use, legal, Camel Foundation, website policies"
        url="https://www.camelfoundation.org/terms-of-use"
        image="/images/meta/terms-of-use.jpg"
      />
      {/* Hero Section for Page Title */}
      <Hero title="Terms of Use" image="/images/terms-of-use.jpg" />

      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-6">Terms of Use</h2>

        <p className="mb-4 text-gray-700">
          Welcome to Camel Foundation. These terms outline the rules and
          regulations for using our website.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">1. Acceptance of Terms</h3>
        <p className="mb-4 text-gray-700">
          By accessing this website, you agree to abide by these terms. If you
          disagree, please refrain from using our site.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">2. Intellectual Property</h3>
        <p className="mb-4 text-gray-700">
          All content on this website, including text, images, and logos, is the
          property of Camel Foundation and may not be copied, distributed, or
          used without permission.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">3. Use of Website</h3>
        <p className="mb-4 text-gray-700">
          You may use this website for lawful purposes only. Any misuse,
          including hacking, data mining, or unauthorized access, is strictly
          prohibited.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">4. Privacy Policy</h3>
        <p className="mb-4 text-gray-700">
          Your use of this website is also governed by our Privacy Policy. Please
          review it for more information on how we handle user data.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">5. Changes to Terms</h3>
        <p className="mb-4 text-gray-700">
          We reserve the right to modify these terms at any time. Updates will be
          posted on this page, and continued use of the site indicates acceptance
          of the revised terms.
        </p>

        <h3 className="text-2xl font-bold mt-8 mb-4">6. Contact Information</h3>
        <p className="mb-4 text-gray-700">
          If you have any questions regarding these Terms of Use, you can contact
          us at <a href="/contact" className="text-blue-500 underline">our contact page</a>.
        </p>
      </div>
    </Layout>
  );
}
