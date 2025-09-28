import Header from "../components/layout/Header"; 
import HeroSection from "../components/sections/HeroSection"; 
import CTASection from "../components/sections/CTASection"; 
import CausesSection from "../components/sections/CausesSection";
import MissionSection from "../components/sections/MissionSection"; 
import FeaturedProjects from "../components/sections/FeaturedProjects"; 
import Footer from "../components/layout/Footer"; 
import CTACards from "../components/sections/CTACards"; 
import GetInTouchSection from "../components/sections/GetInTouchSection"; 
import GetUpdatesForm from "../components/sections/GetUpdatesForm"; //  Import Get Updates Form Component

// 📝 Import JSON Content Files
import homeContent from "../content/home/home.json"; 
import ctaContent from "../content/cta/cta.json"; 
import getInTouchContent from "../content/getintouch/getintouch.json"; 

export default function HomePage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/*  Header Section */}
      <Header />

      {/*  Hero Section (Existing Carousel) */}
      <HeroSection content={homeContent.hero} />

      {/*  Call to Action Section (Quran Quote + Button) */}
      <CTASection content={homeContent.cta_section} />

      {/*  Causes Section */}
      <CausesSection content={homeContent.causes} />

      {/*  Mission Section */}
      <MissionSection />

      {/*  New CTA Cards Section */}
      <CTACards content={ctaContent} /> 

      {/*  Get In Touch Section */}
      <GetInTouchSection content={getInTouchContent} />

      {/*  Get Updates Section (User Subscription Form) */}
      <GetUpdatesForm />

      {/*  Featured Projects */}
      <FeaturedProjects projects={homeContent.featured_projects} />

      {/*  Footer */}
      <Footer />
    </div>
  );
}