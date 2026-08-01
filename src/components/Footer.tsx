import React from 'react';
import { SiteSettings } from '../types';
import { Film, Instagram, Youtube, Linkedin, Twitter, Video } from 'lucide-react';

interface FooterProps {
  settings: SiteSettings;
  onOpenAuth: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenAuth }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white pt-20 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-gray-800">
          
          {/* Studio Brand Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a href="#hero" className="flex items-center gap-3 mb-4 group">
                <div className="w-11 h-11 rounded-2xl bg-[#F4622C] text-white flex items-center justify-center font-black text-xl shadow-md border border-orange-400">
                  <Film className="w-5 h-5 text-white" />
                </div>
                <span className="font-black text-2xl tracking-tighter text-white font-syne">
                  {settings.studio_name || 'Digitomatic'}
                </span>
              </a>

              <p className="text-gray-400 text-sm max-w-sm leading-relaxed mb-6 font-medium">
                {settings.tagline || 'Special Video for Your Project'} — High-impact commercial film production, brand documentaries, and music videos based in Dhaka, Bangladesh serving global clients.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings.social_links?.instagram || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:bg-[#F4622C] hover:border-[#F4622C] transition-all flex items-center justify-center"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.social_links?.youtube || 'https://youtube.com'}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:bg-rose-600 hover:border-rose-600 transition-all flex items-center justify-center"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={settings.social_links?.vimeo || 'https://vimeo.com'}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:bg-teal-500 hover:border-teal-500 transition-all flex items-center justify-center"
                aria-label="Vimeo"
              >
                <Video className="w-4 h-4" />
              </a>
              <a
                href={settings.social_links?.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:bg-[#5B4FEF] hover:border-[#5B4FEF] transition-all flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={settings.social_links?.twitter || 'https://twitter.com'}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:bg-sky-500 hover:border-sky-500 transition-all flex items-center justify-center"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 font-syne">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-gray-300 font-bold">
              <li>
                <a href="#hero" className="hover:text-[#F4622C] transition-colors">
                  Home Overview
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#F4622C] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#F4622C] transition-colors">
                  Studio Capabilities
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#F4622C] transition-colors">
                  Video Portfolio
                </a>
              </li>
              <li>
                <a href="#featured-project" className="hover:text-[#F4622C] transition-colors">
                  Production Timeline
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F4622C] transition-colors">
                  Get In Touch
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 font-syne">
              Studio Headquarters
            </h4>
            <p className="text-sm text-gray-300 font-medium leading-relaxed mb-4">
              {settings.address || 'Level 5, Road 3, Block B, Niketan, Gulshan, Dhaka 1219'}
            </p>
            <p className="text-sm font-black text-white mb-2 font-syne">
              Email:{' '}
              <a href={`mailto:${settings.contact_email}`} className="text-[#F4622C] hover:underline font-normal">
                {settings.contact_email || 'digitomatic2020@gmail.com'}
              </a>
            </p>
            <p className="text-sm font-black text-white mb-6 font-syne">
              Phone: <span className="text-gray-300 font-normal">{settings.contact_phone || '+880 1700-123456'}</span>
            </p>

            <button
              onClick={onOpenAuth}
              className="text-xs font-black text-gray-400 hover:text-white underline underline-offset-4 transition-colors flex items-center gap-1 font-syne"
            >
              ★ Admin Management Portal
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4 font-bold">
          <p>© {currentYear} {settings.studio_name || 'Digitomatic'} Video Production Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#hero" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
            <a href="#hero" className="hover:text-gray-300 transition-colors">
              Cookie Preferences
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
