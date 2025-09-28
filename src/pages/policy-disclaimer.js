import Layout from "../components/layout/Layout";
import Hero from "../components/ui/Hero";
import SeoMeta from "../components/common/SeoMeta";  

export default function PolicyDisclaimer() {
  return (
    <Layout>
      {/* Use SeoMeta with custom values */}
      <SeoMeta
        title="Policy Disclaimer | Camel Foundation"
        description="Read our Policy Disclaimer to understand the terms and conditions governing the use of our website and services."
        keywords="policy disclaimer, website policies, terms of service, Camel Foundation"
        url="https://www.camelfoundation.org/policy-disclaimer"
        image="/images/meta/policy-disclaimer.jpg"
      />

      {/* Hero Section for consistency */}
      <Hero 
        title="Policy Disclaimer" 
        image="/images/policy-disclaimer-hero.jpg" // 🔹 Update with a relevant image
      />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Policy Disclaimer</h1>

        <p className="mb-4 text-gray-700">
          The information provided on the Camel Foundation website is for general informational purposes only. All information is provided in good faith; however, we make no representation or warranty of any kind regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information.
        </p>

        {/* Section 1 - No Liability */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">1. No Liability</h2>
        <p className="mb-4 text-gray-700">
          Under no circumstance shall Camel Foundation be liable for any loss or damage of any kind incurred as a result of using our website. Your use of the website and reliance on any information provided is solely at your own risk.
        </p>

        {/* Section 2 - External Links Disclaimer */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">2. External Links Disclaimer</h2>
        <p className="mb-4 text-gray-700">
          Our website may contain links to external websites that are not provided or maintained by Camel Foundation. We do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external sites.
        </p>

        {/* Section 3 - Fair Use Disclaimer */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">3. Fair Use Disclaimer</h2>
        <p className="mb-4 text-gray-700">
          This website may contain copyrighted material used under fair use. If you are the copyright owner and believe that your material is being used improperly, please contact us.
        </p>

        {/* Section 4 - Contact */}
        <h2 className="text-2xl font-bold mt-6 mb-4 text-gray-800">4. Contact Us</h2>
        <p className="mb-4 text-gray-700">
          If you have any questions about this disclaimer, you can contact us at:
        </p>
        <p className="text-gray-700">
          <strong>Email:</strong> contact@camelfoundation.org
        </p>
      </div>
    </Layout>
  );
}