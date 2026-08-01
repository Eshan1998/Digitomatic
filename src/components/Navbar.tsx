import React, { useState, useEffect } from 'react';
import { SiteSettings, Profile } from '../types';
import { Film, User, LogOut, Settings, Menu, X, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  settings: SiteSettings;
  adminUser: Profile | null;
  onOpenAdmin: () => void;
  onLogoutAdmin: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  adminUser,
  onOpenAdmin,
  onLogoutAdmin,
  onOpenAuth,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Features', href: '#features' },
    { name: 'Projects', href: '#portfolio' },
    { name: 'Timeline', href: '#featured-project' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3.5 border-b border-gray-200/80'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            {settings.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings.studio_name}
                className="h-9 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-11 h-11 rounded-2xl bg-[#111111] text-white flex items-center justify-center font-black text-xl tracking-tighter shadow-md group-hover:scale-105 transition-transform border border-gray-800">
                <Film className="w-5 h-5 text-[#F4622C]" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-black text-xl sm:text-2xl tracking-tighter text-[#111111] leading-none font-syne">
                {settings.studio_name || 'Digitomatic'}
              </span>
              <span className="text-[10px] font-extrabold tracking-widest text-[#F4622C] uppercase mt-0.5">
                Video Studio
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-[#111111]/80 hover:text-[#111111] hover:underline underline-offset-4 transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {adminUser ? (
              <div className="flex items-center gap-2 bg-gray-100/80 rounded-full p-1 pl-3.5 border border-gray-200">
                <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Admin
                </span>
                <button
                  onClick={onOpenAdmin}
                  className="bg-[#111111] hover:bg-black text-white text-xs font-extrabold px-4 py-2 rounded-full transition-colors flex items-center gap-1.5"
                >
                  <Settings className="w-3.5 h-3.5" /> Dashboard
                </button>
                <button
                  onClick={onLogoutAdmin}
                  title="Logout Admin"
                  className="p-1.5 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={onOpenAuth}
                  className="text-sm font-bold text-[#111111] hover:text-[#F4622C] px-3 py-2 transition-colors flex items-center gap-1.5"
                >
                  <User className="w-4 h-4 text-gray-500" /> Log In
                </button>
                <a
                  href="#contact"
                  className="bg-[#111111] hover:bg-[#F4622C] text-white font-extrabold text-sm px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all transform hover:-translate-y-0.5"
                >
                  Get Started
                </a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            {adminUser && (
              <button
                onClick={onOpenAdmin}
                className="bg-black text-white text-xs px-2.5 py-1.5 rounded-full flex items-center gap-1"
              >
                <Settings className="w-3.5 h-3.5" /> Admin
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 bg-white rounded-2xl p-5 shadow-xl border border-gray-100 flex flex-col gap-4">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-gray-700 hover:text-black py-1 border-b border-gray-50"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="pt-2 flex flex-col gap-2">
              {!adminUser ? (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuth();
                    }}
                    className="w-full text-center font-semibold text-sm py-2.5 border border-gray-300 rounded-full text-gray-700"
                  >
                    Log In / Admin Gate
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center bg-black text-white font-semibold text-sm py-2.5 rounded-full"
                  >
                    Get Started
                  </a>
                </>
              ) : (
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdmin();
                    }}
                    className="bg-black text-white font-semibold text-sm px-4 py-2 rounded-full flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4" /> Admin Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onLogoutAdmin();
                    }}
                    className="text-red-600 font-semibold text-sm px-3 py-2"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
