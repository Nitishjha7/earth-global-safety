import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SolutionsSection from "@/components/SolutionsSection";
import CategoriesSection from "@/components/CategoriesSection";
import ProductsSection from "@/components/ProductsSection";
import BrandsSection from "@/components/BrandsSection";
import FeaturesSection from "@/components/FeaturesSection";
import InstallationSection from "@/components/InstallationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <SolutionsSection />
    <CategoriesSection />
    <ProductsSection />
    <FeaturesSection />
    <BrandsSection />
    <InstallationSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
