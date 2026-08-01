import React from 'react';
import { Play, CheckCircle2, Award, Clapperboard } from 'lucide-react';
import { SpiralDoodle, SparkleDoodle, UnderlineDoodle } from './Doodles';

interface WhyUsVideoProps {
  studioName: string;
  onOpenVideoModal: (url?: string) => void;
  videoUrl?: string;
  previewImage?: string;
}

export const WhyUsVideo: React.FC<WhyUsVideoProps> = ({
  studioName = 'Digitomatic',
  onOpenVideoModal,
  videoUrl,
  previewImage = '/src/assets/images/featured_project_cover_1785571220936.jpg',
}) => {
  return (
    <section id="why-us" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <span className="text-xs font-black uppercase tracking-widest text-[#F4622C] bg-[#F4622C]/10 px-4 py-2 rounded-full inline-block mb-4 border border-[#F4622C]/30 font-syne">
            Why Partner With Us
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#111111] tracking-tighter leading-tight mb-6 font-syne">
            Why <span className="relative inline-block text-[#F4622C]">{studioName}<UnderlineDoodle className="absolute -bottom-3 left-0 text-[#111111] w-full h-3" /></span> Would Be Your Best Fit?
          </h2>

          <p className="text-lg text-gray-600 font-medium leading-relaxed">
            We combine high-concept creative direction with uncompromising cinematic execution. From initial storyboard design to the final master grade, we bring your story to life.
          </p>

          <SparkleDoodle className="absolute -top-4 -right-8 w-10 h-10 text-[#F4622C] hidden sm:block" />
          <SpiralDoodle className="absolute top-1/2 -left-12 w-14 h-14 text-[#5B4FEF] hidden md:block" />
        </div>

        {/* Large Featured Video Container */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-[6px] border-white group aspect-[16/9] bg-[#111111]">
            <img
              src={previewImage}
              alt="Digitomatic Production Reel"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Centered Play Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <button
                onClick={() => onOpenVideoModal(videoUrl)}
                className="w-24 h-24 rounded-full bg-[#F4622C] text-white flex items-center justify-center shadow-2xl hover:bg-[#111111] hover:scale-110 transition-all duration-300 border-4 border-white group/btn mb-4"
                aria-label="Play video showreel"
              >
                <Play className="w-10 h-10 fill-white text-white ml-1 group-hover/btn:scale-110 transition-transform" />
              </button>
              <span className="text-white font-black text-2xl tracking-tight drop-shadow-md font-syne">
                Watch Full Studio Showreel (2:15)
              </span>
              <span className="text-gray-300 text-sm mt-1 font-bold">
                Click to play cinematic 4K video preview
              </span>
            </div>

            {/* Overlay Info Badges */}
            <div className="absolute top-6 left-6 hidden sm:flex items-center gap-3 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-xs font-bold">
              <Clapperboard className="w-4 h-4 text-[#F4622C]" />
              <span>4K Anamorphic Grade</span>
            </div>

            <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-gray-100 text-[#111111] text-xs font-extrabold">
              <Award className="w-4 h-4 text-[#F4622C]" />
              <span>Winner Best Commercial Production 2025</span>
            </div>
          </div>

          {/* Quick Value Pillars under video */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white p-7 rounded-[28px] border border-gray-200/80 shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#F4622C]/10 text-[#F4622C] flex items-center justify-center shrink-0 font-extrabold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#111111] text-base mb-1 font-syne">Tailored Visual Strategy</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  Every frame is meticulously crafted around your unique brand identity and campaign goals.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-[28px] border border-gray-200/80 shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-[#5B4FEF]/10 text-[#5B4FEF] flex items-center justify-center shrink-0 font-extrabold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#111111] text-base mb-1 font-syne">End-to-End Production</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  Scripting, location scouting, casting, shooting, editing, motion graphics, and audio mastering.
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-[28px] border border-gray-200/80 shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0 font-extrabold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-[#111111] text-base mb-1 font-syne">Guaranteed Deadlines</h3>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  Rigorous project management ensuring on-time delivery across all campaign deadlines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
