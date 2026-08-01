import React, { useState } from 'react';
import { DBStore, Profile } from '../../types';
import { HeroEditor } from './HeroEditor';
import { ClientLogosEditor } from './ClientLogosEditor';
import { FeaturesEditor } from './FeaturesEditor';
import { FeaturedProjectEditor } from './FeaturedProjectEditor';
import { PortfolioEditor } from './PortfolioEditor';
import { TestimonialsEditor } from './TestimonialsEditor';
import { SettingsEditor } from './SettingsEditor';
import { MediaLibrary } from './MediaLibrary';
import { SqlSchemaModal } from './SqlSchemaModal';
import {
  Layout,
  Image,
  Sparkles,
  Film,
  Video,
  MessageSquare,
  Settings,
  Database,
  ExternalLink,
  LogOut,
  X,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

interface AdminDashboardProps {
  store: DBStore;
  adminUser: Profile;
  onClose: () => void;
  onLogout: () => void;
  onStoreUpdate: (newStore: DBStore) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  store,
  adminUser,
  onClose,
  onLogout,
  onStoreUpdate,
}) => {
  const [activeTab, setActiveTab] = useState<
    'hero' | 'logos' | 'features' | 'featured' | 'portfolio' | 'testimonials' | 'settings' | 'media'
  >('hero');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [sqlModalOpen, setSqlModalOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const navItems = [
    { id: 'hero', label: 'Hero Content', icon: Layout },
    { id: 'logos', label: 'Client Logos', icon: Image },
    { id: 'features', label: 'Feature Cards', icon: Sparkles },
    { id: 'featured', label: 'Featured Project & Timeline', icon: Video },
    { id: 'portfolio', label: 'Video Portfolio', icon: Film },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
    { id: 'settings', label: 'Studio Settings', icon: Settings },
    { id: 'media', label: 'Media Assets', icon: Image },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-gray-100 flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-gray-950 text-white px-5 py-3 rounded-2xl shadow-2xl border border-gray-800 flex items-center gap-2.5 text-xs font-bold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-orange-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-gray-950 text-white flex flex-col shrink-0 border-b md:border-b-0 md:border-r border-gray-800">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm tracking-tight text-white leading-none">Digitomatic CMS</h1>
              <span className="text-[10px] text-gray-400 font-medium">{adminUser.email}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1.5 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-white text-black shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-gray-900'
                }`}
              >
                <IconComp className={`w-4 h-4 ${isActive ? 'text-orange-500' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Actions */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <button
            onClick={() => setSqlModalOpen(true)}
            className="w-full bg-gray-900 hover:bg-gray-800 text-orange-400 text-xs font-bold py-2.5 px-3 rounded-xl border border-gray-800 flex items-center justify-center gap-2 transition-colors"
          >
            <Database className="w-4 h-4" /> Export Supabase SQL
          </button>

          <button
            onClick={onClose}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white text-xs font-bold py-2.5 px-3 rounded-xl border border-gray-800 flex items-center justify-center gap-2 transition-colors"
          >
            <ExternalLink className="w-4 h-4" /> View Public Site
          </button>

          <button
            onClick={onLogout}
            className="w-full text-red-400 hover:text-red-300 text-xs font-bold py-2 px-3 flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout Admin
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-gray-50/50 flex flex-col overflow-y-auto">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200/80 px-8 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-gray-500">
            <span>Admin Dashboard</span>
            <span>/</span>
            <span className="text-black capitalize">{activeTab}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="bg-black hover:bg-gray-800 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Preview Live Site
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl"
              title="Close CMS Dashboard"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Tab Body */}
        <div className="p-6 md:p-8 max-w-6xl w-full mx-auto">
          {activeTab === 'hero' && (
            <HeroEditor
              hero={store.hero_content}
              onUpdate={(updatedHero) =>
                onStoreUpdate({ ...store, hero_content: updatedHero })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'logos' && (
            <ClientLogosEditor
              logos={store.client_logos}
              onUpdateLogos={(updatedLogos) =>
                onStoreUpdate({ ...store, client_logos: updatedLogos })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'features' && (
            <FeaturesEditor
              features={store.features}
              onUpdateFeatures={(updatedFeatures) =>
                onStoreUpdate({ ...store, features: updatedFeatures })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'featured' && (
            <FeaturedProjectEditor
              project={store.featured_project}
              onUpdate={(updatedProject) =>
                onStoreUpdate({ ...store, featured_project: updatedProject })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'portfolio' && (
            <PortfolioEditor
              projects={store.portfolio_projects}
              onUpdateProjects={(updatedPortfolio) =>
                onStoreUpdate({ ...store, portfolio_projects: updatedPortfolio })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'testimonials' && (
            <TestimonialsEditor
              testimonials={store.testimonials}
              onUpdateTestimonials={(updatedTestimonials) =>
                onStoreUpdate({ ...store, testimonials: updatedTestimonials })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsEditor
              settings={store.site_settings}
              onUpdateSettings={(updatedSettings) =>
                onStoreUpdate({ ...store, site_settings: updatedSettings })
              }
              onToast={showToast}
            />
          )}

          {activeTab === 'media' && (
            <MediaLibrary mediaAssets={store.media_assets} onToast={showToast} />
          )}
        </div>
      </main>

      {/* SQL Schema Modal */}
      <SqlSchemaModal
        isOpen={sqlModalOpen}
        onClose={() => setSqlModalOpen(false)}
        onToast={showToast}
      />
    </div>
  );
};
