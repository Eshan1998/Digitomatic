import React, { useState } from 'react';
import { SiteSettings } from '../types';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageSquare, Clock } from 'lucide-react';
import { SquiggleDoodle } from './Doodles';

interface ContactSectionProps {
  settings: SiteSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Commercial Film',
    budget: '$5k - $15k',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', projectType: 'Commercial Film', budget: '$5k - $15k', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-gray-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contact Information & Studio Location */}
          <div className="lg:col-span-5">
            <span className="text-xs font-black uppercase tracking-widest text-[#F4622C] bg-[#F4622C]/10 px-4 py-2 rounded-full inline-block mb-4 border border-[#F4622C]/30 font-syne">
              Let's Create Together
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tighter leading-tight mb-6 font-syne">
              Start Your Next Video Project
            </h2>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 font-medium">
              Have a commercial pitch, music video concept, or brand documentary in mind? Contact our studio directly or send a message below.
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              {/* Address */}
              <div className="bg-[#FAFAFA] p-5 rounded-[24px] border border-gray-200/80 shadow-xs flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#F4622C]/10 text-[#F4622C] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-0.5 font-syne">Studio Location</h4>
                  <p className="text-sm font-extrabold text-[#111111] leading-snug font-syne">
                    {settings.address || 'Level 5, Road 3, Block B, Niketan, Gulshan, Dhaka 1219'}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="bg-[#FAFAFA] p-5 rounded-[24px] border border-gray-200/80 shadow-xs flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#5B4FEF]/10 text-[#5B4FEF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-0.5 font-syne">Direct Studio Email</h4>
                  <a
                    href={`mailto:${settings.contact_email || 'digitomatic2020@gmail.com'}`}
                    className="text-sm font-extrabold text-[#111111] hover:text-[#F4622C] transition-colors font-syne"
                  >
                    {settings.contact_email || 'digitomatic2020@gmail.com'}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-[#FAFAFA] p-5 rounded-[24px] border border-gray-200/80 shadow-xs flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-0.5 font-syne">Studio Desk</h4>
                  <a
                    href={`tel:${settings.contact_phone || '+880 1700-123456'}`}
                    className="text-sm font-extrabold text-[#111111] hover:text-[#F4622C] transition-colors font-syne"
                  >
                    {settings.contact_phone || '+880 1700-123456'}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#F4622C]/10 border border-[#F4622C]/30 p-4 rounded-2xl flex items-center gap-3 text-[#111111] text-xs font-extrabold">
              <Clock className="w-4 h-4 text-[#F4622C] shrink-0" />
              <span>Typical Response Time: Within 24 Business Hours</span>
            </div>
          </div>

          {/* Right Side: Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAFAFA] p-8 sm:p-10 rounded-[36px] border border-gray-200/80 shadow-xl relative">
            <h3 className="text-2xl sm:text-3xl font-black text-[#111111] tracking-tight mb-2 font-syne">
              Send Us A Project Inquiry
            </h3>
            <p className="text-sm text-gray-500 mb-8 font-medium">
              Fill out the form below and our production lead will schedule an initial concept call.
            </p>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-8 rounded-2xl text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="font-black text-xl mb-1 font-syne">Inquiry Received!</h4>
                <p className="text-sm text-emerald-800 font-medium">
                  Thank you for reaching out to Digitomatic. Our director of production will review your concept and contact you shortly at {formData.email || 'your email'}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#111111] mb-2 font-syne">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111] focus:bg-white transition-all shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#111111] mb-2 font-syne">
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@brand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111] focus:bg-white transition-all shadow-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#111111] mb-2 font-syne">
                      Project Category
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111] focus:bg-white transition-all shadow-xs"
                    >
                      <option value="Commercial Film">Commercial Film</option>
                      <option value="Music Video">Music Video</option>
                      <option value="Cinematography">Cinematography</option>
                      <option value="Documentary">Documentary</option>
                      <option value="Brand Story">Brand Story / Social Reel</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-[#111111] mb-2 font-syne">
                      Estimated Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-sm font-semibold text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111] focus:bg-white transition-all shadow-xs"
                    >
                      <option value="Under $5,000">Under $5,000</option>
                      <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                      <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                      <option value="$50,000+">$50,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-[#111111] mb-2 font-syne">
                    Project Concept & Deliverables *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your campaign goals, timeline, and preferred video style..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-2xl p-4 text-sm font-semibold text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111] focus:bg-white transition-all shadow-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#111111] hover:bg-[#F4622C] text-white font-black text-base py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 font-syne"
                >
                  <Send className="w-5 h-5" />
                  Submit Studio Inquiry
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
