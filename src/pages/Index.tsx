import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServiceGrid from "@/components/ServiceGrid";
import DigitalShowroom from "@/components/DigitalShowroom";
import TrustSection from "@/components/TrustSection";
import ProjectScopingForm from "@/components/ProjectScopingForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ServiceGrid />
      <DigitalShowroom />
      <TrustSection />
      <ProjectScopingForm />
      <Footer />
    </div>
  );
};

export default Index;
