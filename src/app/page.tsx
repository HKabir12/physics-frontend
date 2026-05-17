// ── বাকি components পরে একটা একটা করে add হবে ──
// import HeroSection     from "@/components/HeroSection";
// import FeaturesSection from "@/components/FeaturesSection";
// import OfferingsSection from "@/components/OfferingsSection";
// import AboutSection    from "@/components/AboutSection";
// import ContactSection  from "@/components/ContactSection";
// import Footer          from "@/components/Footer";

import AboutSection from "@/components/home/AboutSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HeroSection from "@/components/home/HeroSection";
import OfferingsSection from "@/components/home/OfferingsSection";
import Navbar from "@/components/shared/Navbar";



export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <OfferingsSection />
      <div className="section-divider" />
      <AboutSection />
      {/* <ContactSection/> */}
      {/* Placeholder — HeroSection আসছে Step 2 এ */}
      {/* <div className="min-h-screen flex items-center justify-center">
        <p className="text-brand-muted font-bangla text-lg">
          ✅ Navbar ready — Step 2: HeroSection আসছে…
        </p>
      </div> */}

      {/* বাকি sections আসবে একটা একটা করে */}
    </main>
  );
}
