import React, { useState, useEffect } from 'react';
import { DBStore, Profile } from './types';
import { api } from './lib/api';
import { initialDBStore } from './data/initialData';

// Public Components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientLogos } from './components/ClientLogos';
import { WhyUsVideo } from './components/WhyUsVideo';
import { FeatureGrid } from './components/FeatureGrid';
import { FeaturedProjectSection } from './components/FeaturedProject';
import { PortfolioGrid } from './components/PortfolioGrid';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';

// Admin Components
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

export default function App() {
  const [store, setStore] = useState<DBStore>(initialDBStore);
  const [loading, setLoading] = useState(true);

  // Admin state
  const [adminUser, setAdminUser] = useState<Profile | null>(() => {
    const saved = localStorage.getItem('digitomatic_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  // Video Modal state
  const [videoModal, setVideoModal] = useState<{ isOpen: boolean; url?: string; title?: string }>({
    isOpen: false,
  });

  // Load content from API
  const loadData = async () => {
    try {
      const data = await api.getContent();
      setStore(data);
    } catch (err) {
      console.error('Failed to load site data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    // Check if URL contains /admin or #admin to open admin panel automatically
    if (window.location.pathname === '/admin' || window.location.hash === '#admin') {
      if (adminUser) {
        setAdminDashboardOpen(true);
      } else {
        setAdminLoginOpen(true);
      }
    }
  }, []);

  const handleAdminSuccess = (user: Profile) => {
    setAdminUser(user);
    localStorage.setItem('digitomatic_admin_user', JSON.stringify(user));
    setAdminDashboardOpen(true);
  };

  const handleAdminLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('digitomatic_admin_user');
    setAdminDashboardOpen(false);
  };

  const openVideoModal = (url?: string, title?: string) => {
    setVideoModal({
      isOpen: true,
      url: url || store.featured_project?.video_url || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      title: title || store.featured_project?.title || 'Digitomatic Showreel',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4" />
        <h2 className="font-black text-xl text-gray-900 tracking-tight">Digitomatic Video Studio</h2>
        <p className="text-xs text-gray-400 mt-1 font-medium">Loading editorial content & media...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        settings={store.site_settings}
        adminUser={adminUser}
        onOpenAdmin={() => setAdminDashboardOpen(true)}
        onLogoutAdmin={handleAdminLogout}
        onOpenAuth={() => setAdminLoginOpen(true)}
      />

      {/* Main Public Site Sections */}
      <main>
        {/* Hero Section */}
        <Hero hero={store.hero_content} onOpenVideoModal={openVideoModal} />

        {/* Client Logos Strip */}
        <ClientLogos logos={store.client_logos} />

        {/* Why Digitomatic Section with Video Player */}
        <WhyUsVideo
          studioName={store.site_settings.studio_name}
          onOpenVideoModal={openVideoModal}
          videoUrl={store.featured_project?.video_url}
          previewImage={store.featured_project?.image_url}
        />

        {/* 6 Feature Cards Grid */}
        <FeatureGrid features={store.features} />

        {/* Coming Soon / Featured Project Timeline Section */}
        <FeaturedProjectSection
          project={store.featured_project}
          onOpenVideoModal={openVideoModal}
        />

        {/* Portfolio Projects Grid */}
        <PortfolioGrid
          projects={store.portfolio_projects}
          onOpenVideoModal={openVideoModal}
        />

        {/* Client Testimonials */}
        <Testimonials testimonials={store.testimonials} />

        {/* Contact Section */}
        <ContactSection settings={store.site_settings} />
      </main>

      {/* Footer */}
      <Footer
        settings={store.site_settings}
        onOpenAuth={() => {
          if (adminUser) setAdminDashboardOpen(true);
          else setAdminLoginOpen(true);
        }}
      />

      {/* Video Modal Player */}
      <VideoModal
        isOpen={videoModal.isOpen}
        onClose={() => setVideoModal({ isOpen: false })}
        videoUrl={videoModal.url}
        title={videoModal.title}
      />

      {/* Admin Login Gate Modal */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onSuccess={handleAdminSuccess}
      />

      {/* Full Screen Admin Management Dashboard */}
      {adminDashboardOpen && adminUser && (
        <AdminDashboard
          store={store}
          adminUser={adminUser}
          onClose={() => setAdminDashboardOpen(false)}
          onLogout={handleAdminLogout}
          onStoreUpdate={(newStore) => setStore(newStore)}
        />
      )}
    </div>
  );
}
