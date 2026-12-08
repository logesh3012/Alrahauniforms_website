import { useCallback, useEffect, useState } from 'react';
import { navLinks } from './data/companyData';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSlideshow from './components/HeroSlideshow';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProductsSection from './components/ProductsSection';
import WhyChooseUs from './components/WhyChooseUs';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';
import BackToTop from './components/BackToTop';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);
  const [prefillSubject, setPrefillSubject] = useState('');

  // Scroll-spy to highlight active navigation link automatically
  useEffect(() => {
    const sectionIds = navLinks.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const handleInquire = useCallback(
    (subjectTitle) => {
      setPrefillSubject(subjectTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Preloader />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSlideshow onNavigate={handleNavigate} />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedItem} />
        <ProductsSection onSelectProduct={setSelectedItem} />
        <WhyChooseUs />
        <ProjectsSection onSelectProject={setSelectedItem} />
        <TestimonialsSection />
        <GallerySection />
        <ContactSection prefillSubject={prefillSubject} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onInquire={handleInquire}
      />

      <BackToTop />
    </div>
  );
}
