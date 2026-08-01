import React from 'react';
import { Testimonial } from '../types';
import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ testimonials }) => {
  return (
    <section className="py-24 bg-[#FAFAFA] border-t border-gray-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#F4622C] bg-[#F4622C]/10 px-4 py-2 rounded-full inline-block mb-3 border border-[#F4622C]/30 font-syne">
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tighter mb-4 font-syne">
            Loved By Directors & Marketing Teams
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            Read what our partners say about working with the Digitomatic video production crew.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white p-8 rounded-[28px] border border-gray-200/80 flex flex-col justify-between relative group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-gray-700 italic leading-relaxed mb-6 font-medium">
                  "{t.quote}"
                </p>
              </div>

              {/* Author details */}
              <div className="pt-4 border-t border-gray-200/80 flex items-center gap-3.5">
                {t.avatar_url ? (
                  <img
                    src={t.avatar_url}
                    alt={t.client_name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#111111] text-white font-black text-sm flex items-center justify-center font-syne">
                    {t.client_name.charAt(0)}
                  </div>
                )}
                <div>
                  <h4 className="font-extrabold text-[#111111] text-sm font-syne">{t.client_name}</h4>
                  <p className="text-xs text-gray-500 font-bold">{t.role_company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
