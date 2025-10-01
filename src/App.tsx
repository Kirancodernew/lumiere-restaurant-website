import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useStore } from './store/useStore';
import { AuthManager } from './components/Auth/AuthManager';
import { ErrorBoundary } from './components/Common/ErrorBoundary';
import { LoadingScreen } from './components/Common/LoadingScreen';
import { SEOHead } from './components/SEO/SEOHead';
import { SkipToContent } from './components/Accessibility/SkipToContent';
import { BackToTop } from './components/Common/BackToTop';
import { CookieConsent } from './components/Common/CookieConsent';
import { Header } from './components/Layout/Header';
import { Footer } from './components/Layout/Footer';
import { Hero } from './components/Hero/Hero';
import { MenuSection } from './components/Menu/MenuSection';
import { AboutSection } from './components/About/AboutSection';
import { EventsSection } from './components/Events/EventsSection';
import { ContactSection } from './components/Contact/ContactSection';
import { ReviewsSection } from './components/Reviews/ReviewsSection';
import { GallerySection } from './components/Gallery/GallerySection';
import { LocationSection } from './components/Location/LocationSection';
import { NotificationSystem } from './components/Common/NotificationSystem';
import { CartModal } from './components/Modals/CartModal';
import { ReservationModal } from './components/Modals/ReservationModal';
import { UserProfileModal } from './components/Modals/UserProfileModal';
import { OrderHistoryModal } from './components/Modals/OrderHistoryModal';
import { ReservationHistoryModal } from './components/Modals/ReservationHistoryModal';
import { LoyaltyModal } from './components/Modals/LoyaltyModal';
import { GiftCardModal } from './components/Modals/GiftCardModal';
import { WelcomeMessage } from './components/Common/WelcomeMessage';
import { OfflineIndicator } from './components/Common/OfflineIndicator';
import { KeyboardNavigation } from './components/Common/KeyboardNavigation';
import { PrintStyles } from './components/Common/PrintStyles';
import { PerformanceMonitor } from './components/Performance/PerformanceMonitor';
import { ServiceWorkerRegistration } from './components/Performance/ServiceWorker';
import { GoogleAnalytics } from './components/Analytics/GoogleAnalytics';
import { NotFoundPage } from './components/Pages/NotFoundPage';
import { PrivacyPolicy } from './components/Pages/PrivacyPolicy';
import { TermsOfService } from './components/Pages/TermsOfService';

function App() {
  const { isDarkMode } = useStore();
  const [currentSection, setCurrentSection] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on app load
  useEffect(() => {
    const initializeApp = async () => {
      // Simulate app initialization
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const authData = localStorage.getItem('lumiere_auth');
      if (authData) {
        const { isAuthenticated: authStatus } = JSON.parse(authData);
        setIsAuthenticated(authStatus);
      }
      
      setIsLoading(false);
    };

    initializeApp();
  }, []);

  // Original auth check effect
  useEffect(() => {
    const authData = localStorage.getItem('lumiere_auth');
    if (authData) {
      const { isAuthenticated: authStatus } = JSON.parse(authData);
      setIsAuthenticated(authStatus);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
          setCurrentSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: [0.3],
      rootMargin: '-100px 0px -100px 0px'
    });

    const sections = ['home', 'menu', 'about', 'events', 'reviews', 'gallery', 'location', 'contact'];
    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  // Show loading screen during initialization
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Show authentication flow if not authenticated
  if (!isAuthenticated) {
    return <AuthManager onAuthSuccess={handleAuthSuccess} />;
  }

  const MainContent = () => (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <SkipToContent />
      <Header currentSection={currentSection} scrollToSection={scrollToSection} />
      
      <main id="main-content">
        <Hero scrollToSection={scrollToSection} />
        <MenuSection />
        <AboutSection />
        <EventsSection />
        <ReviewsSection />
        <GallerySection />
        <LocationSection />
        <ContactSection />
      </main>

      <Footer />
      
      {/* Modals and Overlays */}
      <CartModal />
      <ReservationModal />
      <UserProfileModal />
      <OrderHistoryModal />
      <ReservationHistoryModal />
      <LoyaltyModal />
      <GiftCardModal />
      <NotificationSystem />
      <WelcomeMessage />
      <OfflineIndicator />
      <KeyboardNavigation />
      <BackToTop />
      <CookieConsent />
      <PrintStyles />
      <PerformanceMonitor />
      <ServiceWorkerRegistration />
      <GoogleAnalytics trackingId="GA_MEASUREMENT_ID" />

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-amber-500 z-50 origin-left"
        style={{
          scaleX: 0
        }}
        whileInView={{
          scaleX: 1
        }}
        viewport={{ once: false, amount: 0 }}
      />
    </div>
  );
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <Router>
          <SEOHead />
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Router>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;