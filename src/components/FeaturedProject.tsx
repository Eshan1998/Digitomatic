import React from 'react';
import { FeaturedProject as FeaturedProjectType } from '../types';
import { ArrowRight, Film, Video, FileText, CheckCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { SparkleDoodle, LoopDoodle } from './Doodles';

interface FeaturedProjectProps {
  project: FeaturedProjectType;
  onOpenVideoModal: (url?: string) => void;
}

export const FeaturedProjectSection: React.FC<FeaturedProjectProps> = ({
  project,
  onOpenVideoModal,
}) => {
  const renderStepIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Video;
    return <IconComponent className="w-5 h-5 text-white" />;
  };

  return (
    <section id="featured-project" className="py-24 bg-[#FAFAFA] relative overflow-hidden border-t border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Rounded Image */}
          <div className="lg:col-span-6 relative">
            <LoopDoodle className="absolute -top-6 -left-6 w-20 h-10 text-[#5B4FEF] z-10" />
            <SparkleDoodle className="absolute -bottom-6 -right-6 w-10 h-10 text-[#F4622C] z-10" />

            <div className="relative rounded-[36px] overflow-hidden shadow-2xl border-[6px] border-white bg-[#111111] aspect-[4/3]">
              <img
                src={project.image_url || '/src/assets/images/featured_project_cover_1785571220936.jpg'}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Status Badge */}
              <div className="absolute top-6 left-6 bg-amber-400 text-[#111111] font-black text-xs uppercase tracking-widest px-4 py-2 rounded-full shadow-md font-syne">
                ★ Coming Soon Premier
              </div>

              {/* Overlay Title */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-[#F4622C] font-extrabold block mb-1">
                  Featured Production
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow font-syne">
                  {project.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Right Column: Heading & Numbered Timeline */}
          <div className="lg:col-span-6">
            <span className="text-xs font-black uppercase tracking-widest text-rose-600 bg-rose-500/10 px-4 py-2 rounded-full inline-block mb-4 border border-rose-200 font-syne">
              Behind The Scenes
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tighter leading-tight mb-6 font-syne">
              {project.title || 'Coming Soon Projects Movie'}
            </h2>

            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed mb-8">
              Take a glance into our structured 3-phase production pipeline engineered to take complex cinematic concepts to final delivery seamlessly.
            </p>

            {/* Timeline Steps */}
            <div className="space-y-6 mb-8 relative">
              {/* Vertical timeline connector line */}
              <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-300 -z-0 hidden sm:block" />

              {project.timeline?.map((step, idx) => (
                <div key={idx} className="flex items-start gap-4 sm:gap-6 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-[#111111] text-white font-black flex items-center justify-center shrink-0 shadow-md">
                    {renderStepIcon(step.icon)}
                  </div>
                  <div className="bg-white p-5 rounded-[24px] border border-gray-200/80 shadow-xs flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-extrabold text-[#111111] text-base font-syne">
                        Phase 0{step.step_number || idx + 1}: {step.title}
                      </h4>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        Active Pipeline
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex items-center gap-4">
              <a
                href={project.cta_link || '#portfolio'}
                className="bg-[#111111] hover:bg-[#F4622C] text-white font-extrabold text-sm px-7 py-3.5 rounded-full shadow-md transition-all flex items-center gap-2"
              >
                {project.cta_label || 'See Details Project'}
                <ArrowRight className="w-4 h-4" />
              </a>

              {project.video_url && (
                <button
                  onClick={() => onOpenVideoModal(project.video_url)}
                  className="text-sm font-extrabold text-[#111111] hover:text-[#F4622C] px-4 py-3 underline underline-offset-4 flex items-center gap-2 transition-colors"
                >
                  <Film className="w-4 h-4 text-[#F4622C]" /> Watch Teaser
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
