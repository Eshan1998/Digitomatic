import React from 'react';
import { HeroContent } from '../types';
import { Play, ArrowRight, Star, Sparkles } from 'lucide-react';
import { SquiggleDoodle, SparkleDoodle, LoopDoodle, SpiralDoodle } from './Doodles';

interface HeroProps {
  hero: HeroContent;
  onOpenVideoModal: (url?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ hero, onOpenVideoModal }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#FAFAFA]">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-tr from-[#F4622C]/10 via-[#5B4FEF]/10 to-amber-200/20 blur-3xl pointer-events-none -z-10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-6 relative z-10">
            {/* Badge */}
            {hero.badge_text && (
              <div className="inline-flex items-center gap-2 bg-[#5B4FEF]/10 border border-[#5B4FEF]/30 text-[#5B4FEF] text-xs font-extrabold uppercase tracking-widest px-4 py-2 rounded-full mb-6 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#5B4FEF] fill-[#5B4FEF]" />
                {hero.badge_text}
              </div>
            )}

            {/* Headline */}
            <div className="relative">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-black text-[#111111] tracking-tighter leading-[0.95] mb-6 font-syne">
                {hero.headline || 'Special Video for Your Project'}
              </h1>
              {/* Floating doodle near heading */}
              <SquiggleDoodle className="absolute -top-7 right-4 w-20 h-10 text-[#F4622C] hidden sm:block" />
            </div>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-gray-600 font-medium leading-relaxed mb-8 max-w-xl">
              {hero.subtext ||
                'Digitomatic is a premier video production studio crafting high-impact commercials, brand documentaries, and visual films that captivate global audiences.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={hero.cta_link || '#contact'}
                className="bg-[#111111] hover:bg-[#F4622C] text-white font-extrabold text-base px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2.5 group"
              >
                {hero.cta_label || 'Get Started'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => onOpenVideoModal()}
                className="bg-white hover:bg-gray-100 text-[#111111] font-extrabold text-base px-7 py-4 rounded-full border-2 border-gray-200 transition-all flex items-center gap-3 shadow-xs hover:border-[#111111]"
              >
                <div className="w-8 h-8 rounded-full bg-[#F4622C] text-white flex items-center justify-center shadow-xs">
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
                Watch Reel
              </button>
            </div>

            {/* Key Stats Pill */}
            <div className="mt-10 pt-8 border-t border-gray-200/80 flex items-center gap-8">
              <div>
                <div className="text-3xl font-black text-[#111111] font-syne">150+</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Films Produced</div>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <div className="text-3xl font-black text-[#111111] font-syne">98%</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Client Rating</div>
              </div>
              <div className="h-8 w-px bg-gray-200" />
              <div>
                <div className="flex items-center text-amber-500 gap-1 font-black text-2xl font-syne">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  4.9/5
                </div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">Global Reviews</div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Photo with Large Rounded Frame */}
          <div className="lg:col-span-6 relative">
            {/* Floating Decorative Doodles around Image */}
            <SparkleDoodle className="absolute -top-10 -left-8 w-12 h-12 text-[#F4622C] z-20 animate-pulse" />
            <SpiralDoodle className="absolute -bottom-8 -left-10 w-16 h-16 text-[#5B4FEF] z-20 hidden sm:block" />
            <LoopDoodle className="absolute -top-8 -right-6 w-24 h-12 text-teal-500 z-20" />

            {/* Main Rounded Image Container */}
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="aspect-[4/3] sm:aspect-[14/11] rounded-[40px] overflow-hidden shadow-2xl border-[6px] border-white bg-gray-100 relative group">
                <img
                  src={hero.image_url || '/src/assets/images/hero_videographer_1785571208122.jpg'}
                  alt="Digitomatic Videographer Crew"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Play Badge Button */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <button
                    onClick={() => onOpenVideoModal()}
                    className="w-22 h-22 rounded-full bg-white/95 backdrop-blur-md text-[#111111] flex items-center justify-center shadow-2xl hover:scale-110 transition-all border-2 border-white group/btn"
                    aria-label="Play showreel"
                  >
                    <Play className="w-9 h-9 fill-[#111111] text-[#111111] ml-1 group-hover/btn:text-[#F4622C] group-hover/btn:fill-[#F4622C] transition-colors" />
                  </button>
                </div>

                {/* Floating On-Set Badge */}
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md p-3.5 px-5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500 animate-ping" />
                  <div className="flex flex-col">
                    <span className="text-xs font-extrabold text-[#111111]">Live On-Set Studio</span>
                    <span className="text-[11px] text-gray-500 font-bold">4K Anamorphic Production</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
