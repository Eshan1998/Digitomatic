import React, { useState } from 'react';
import { PortfolioProject } from '../types';
import { Play, Film, Calendar, ExternalLink, Sparkles } from 'lucide-react';
import { SquiggleDoodle } from './Doodles';

interface PortfolioGridProps {
  projects: PortfolioProject[];
  onOpenVideoModal: (url: string, title?: string) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects, onOpenVideoModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Cinematography', 'Commercial', 'Music Video', 'Documentary'];

  const sortedProjects = [...projects].sort((a, b) => a.sort_order - b.sort_order);

  const filteredProjects =
    selectedCategory === 'All'
      ? sortedProjects
      : sortedProjects.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="portfolio" className="py-24 bg-white border-t border-gray-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-500/10 px-4 py-2 rounded-full inline-block mb-3 border border-teal-200 font-syne">
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tighter mb-4 font-syne">
            Our Featured Video Portfolio
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            Explore our diverse collection of commercial films, music videos, and brand documentaries.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-extrabold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-white shadow-md'
                  : 'bg-[#FAFAFA] text-[#111111] hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#FAFAFA] rounded-[28px] overflow-hidden border border-gray-200/80 shadow-xs hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
            >
              {/* Thumbnail Container with Play Overlay */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#111111]">
                <img
                  src={project.thumbnail_url || 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800'}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <button
                    onClick={() => onOpenVideoModal(project.video_url, project.title)}
                    className="w-14 h-14 rounded-full bg-[#F4622C] text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform group/btn"
                    aria-label={`Play ${project.title}`}
                  >
                    <Play className="w-6 h-6 fill-white text-white ml-0.5" />
                  </button>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-[#111111]/80 backdrop-blur-md text-white text-[11px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider font-syne">
                  {project.category}
                </div>

                {/* Year Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-[#111111] text-xs font-black px-3 py-1 rounded-full flex items-center gap-1 shadow-xs">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  {project.year}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  {project.client_name && (
                    <span className="text-xs font-extrabold text-[#F4622C] uppercase tracking-wider block mb-1">
                      {project.client_name}
                    </span>
                  )}
                  <h3 className="text-xl font-black text-[#111111] tracking-tight mb-2 group-hover:text-[#F4622C] transition-colors font-syne">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-4 font-normal">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200/80 flex items-center justify-between">
                  <button
                    onClick={() => onOpenVideoModal(project.video_url, project.title)}
                    className="text-xs font-extrabold text-[#111111] hover:text-[#F4622C] flex items-center gap-1.5 group/link transition-colors"
                  >
                    <span>Watch Full Video</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-[#FAFAFA] rounded-[32px] border border-gray-200">
            <Film className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 font-bold">No projects found in this category.</p>
          </div>
        )}

      </div>
    </section>
  );
};
