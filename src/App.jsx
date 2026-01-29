import Navbar from "./components/Navbar";
import HeroFAQ from "./components/HeroFAQ";
import FAQSection from "./components/FAQSection";
import ServicesCTA from "./components/ServicesCTA";
import ContactSection from "./components/ContactSection";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <HeroFAQ />
      <FAQSection />
      <ServicesCTA />
      <ContactSection />
      <MapSection />
      <Footer />
    </>
  );
}
