import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedSection from "@/components/FeaturedSection";
import GallerySection from "@/components/GallerySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import WelcomeModal from "@/components/WelcomeModal";
import { CartDrawer } from "@/components/CartDrawer";
import ReviewSection from "@/components/ReviewSection";
import CustomizationSection from "@/components/CustomizationSection";
import Footer from "@/components/Footer";

const Index = () => {
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    sectionsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="ambient-orb" style={{ width: 400, height: 400, top: '10%', left: '-5%', background: 'rgba(212,176,173,0.08)' }} />
      <div className="ambient-orb" style={{ width: 350, height: 350, top: '40%', right: '-8%', background: 'rgba(228,192,180,0.07)', animationDelay: '4s' }} />
      <div className="ambient-orb" style={{ width: 300, height: 300, bottom: '15%', left: '10%', background: 'rgba(201,165,152,0.06)', animationDelay: '8s' }} />

      <WelcomeModal />
      <CartDrawer />
      <Navbar />

      <HeroSection />

      <div className="liquid-divider" />

      <div ref={el => sectionsRef.current[0] = el} className="section-reveal">
        <FeaturedSection />
      </div>

      <div className="liquid-divider" />

      <div ref={el => sectionsRef.current[1] = el} className="section-reveal">
        <GallerySection />
      </div>

      <div className="liquid-divider" />

      <div ref={el => sectionsRef.current[2] = el} className="section-reveal">
        <ReviewSection />
      </div>

      <div className="liquid-divider" />

      <div ref={el => sectionsRef.current[3] = el} className="section-reveal">
        <CustomizationSection />
      </div>

      <div className="liquid-divider" />

      <div ref={el => sectionsRef.current[4] = el} className="section-reveal">
        <WhyChooseUs />
      </div>

      <Footer />
    </div>
  );
};

export default Index;
