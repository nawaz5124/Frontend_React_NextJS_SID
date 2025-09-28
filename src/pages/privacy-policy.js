import SeoMeta from "../components/common/SeoMeta";  
import Layout from "../components/layout/Layout";
import Hero from "../components/ui/Hero";

export default function PrivacyPolicy() {
  return (
    <Layout>

      {/* Use SeoMeta for SEO optimization */}
      <SeoMeta
        title="Privacy Policy | Camel Foundation"
        description="Understand how Camel Foundation collects, stores, and protects your personal data."
        keywords="privacy policy, data security, user data protection"
        url="https://www.camelfoundation.org/privacy-policy"
        image="/images/meta/privacy-policy.jpg"
      />

      {/* Use SeoMeta with custom values */}
      <SeoMeta
      title="Privacy Policy | Camel Foundation"
      description="Understand how we collect, store, and protect your data."
      keywords="privacy policy, data security, user data protection"
      url="https://www.camelfoundation.org/privacy-policy"
      image="/images/meta/privacy-policy.jpg"
      />

      {/* Hero Section to maintain consistency */}
      <Hero 
        title="Privacy Policy" 
        image="/images/privacy-policy-hero.jpg" // 🔹 Update with a relevant image
      />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Privacy Policy</h1>

        <p className="mb-4 text-gray-700">
          This Privacy Policy describes how Camel Foundation collects, uses, and protects your personal data when you use our website and services.
        </p>

        {/* Section 1 - Data Collection */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">1. Information We Collect</h2>
        <p className="mb-4 text-gray-700">
          We collect the following types of information:
        </p>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Personal Information (e.g., Name, Email, Phone Number)</li>
          <li>Donation Details (if applicable)</li>
          <li>Website Usage Data (e.g., cookies, analytics)</li>
        </ul>

        {/* Section 2 - How We Use Data */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">2. How We Use Your Information</h2>
        <p className="mb-4 text-gray-700">
          Your data is used to:
        </p>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Process donations and provide receipts</li>
          <li>Send updates about our initiatives</li>
          <li>Improve website experience</li>
        </ul>

        {/* Section 3 - Data Protection */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">3. Data Protection</h2>
        <p className="mb-4 text-gray-700">
          We implement security measures to protect your personal data. However, no method of transmission over the internet is 100% secure.
        </p>

        {/* Section 4 - Third-Party Sharing */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">4. Sharing Your Information</h2>
        <p className="mb-4 text-gray-700">
          We do not sell or rent your personal data. We may share information with trusted partners for operational purposes (e.g., payment processing).
        </p>

        {/* Section 5 - User Rights */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">5. Your Rights</h2>
        <p className="mb-4 text-gray-700">
          You have the right to:
        </p>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Access, update, or delete your personal data</li>
          <li>Opt-out of marketing emails</li>
          <li>Request a copy of the information we hold about you</li>
        </ul>

        {/* Section 6 - Contact */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">6. Contact Us</h2>
        <p className="mb-4 text-gray-700">
          If you have any questions about this Privacy Policy, contact us at:
        </p>
        <p className="text-gray-700">
          <strong>Email:</strong> contact@camelfoundation.org
        </p>
      </div>
    </Layout>
  );
}