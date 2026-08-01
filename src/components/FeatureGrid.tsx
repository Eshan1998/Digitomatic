import React from 'react';
import { Feature } from '../types';
import * as LucideIcons from 'lucide-react';
import { SparkleDoodle } from './Doodles';

interface FeatureGridProps {
  features: Feature[];
}

const colorMap: Record<string, { bg: string; text: string; badge: string; border: string }> = {
  orange: {
    bg: 'bg-[#F4622C]/10',
    text: 'text-[#F4622C]',
    badge: 'bg-[#F4622C]',
    border: 'hover:border-[#F4622C]/40',
  },
  indigo: {
    bg: 'bg-[#5B4FEF]/10',
    text: 'text-[#5B4FEF]',
    badge: 'bg-[#5B4FEF]',
    border: 'hover:border-[#5B4FEF]/40',
  },
  red: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-600',
    badge: 'bg-rose-500',
    border: 'hover:border-rose-300',
  },
  yellow: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-600',
    badge: 'bg-amber-500',
    border: 'hover:border-amber-300',
  },
  teal: {
    bg: 'bg-teal-500/10',
    text: 'text-teal-600',
    badge: 'bg-teal-500',
    border: 'hover:border-teal-300',
  },
};

export const FeatureGrid: React.FC<FeatureGridProps> = ({ features }) => {
  const sortedFeatures = [...features].sort((a, b) => a.sort_order - b.sort_order);

  const renderIcon = (iconName: string, colorClass: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Sparkles;
    return <IconComponent className={`w-6 h-6 ${colorClass}`} />;
  };

  return (
    <section id="features" className="py-24 bg-white border-t border-gray-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#5B4FEF] bg-[#5B4FEF]/10 px-4 py-2 rounded-full inline-block mb-3 border border-[#5B4FEF]/30 font-syne">
            Why Choose Digitomatic
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] tracking-tighter mb-4 font-syne">
            Crafted for Unmatched Visual Impact
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            Our comprehensive video studio workflow delivers world-class cinematic storytelling engineered to meet your brand's growth objectives.
          </p>
        </div>

        {/* 2 rows x 3 columns Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedFeatures.map((feat) => {
            const styles = colorMap[feat.accent_color] || colorMap.orange;

            return (
              <div
                key={feat.id}
                className={`bg-[#FAFAFA] p-8 rounded-[28px] border border-gray-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${styles.border} group relative flex flex-col justify-between`}
              >
                <div>
                  {/* Small colored icon badge */}
                  <div
                    className={`w-14 h-14 rounded-2xl ${styles.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xs`}
                  >
                    {renderIcon(feat.icon, styles.text)}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-black text-[#111111] tracking-tight mb-3 font-syne">
                    {feat.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {feat.description}
                  </p>
                </div>

                {/* Bottom indicator pill */}
                <div className="mt-8 pt-4 border-t border-gray-200/60 flex items-center justify-between text-xs text-gray-400 font-bold">
                  <span className="uppercase tracking-wider font-syne">Feature 0{feat.sort_order}</span>
                  <div className={`w-2.5 h-2.5 rounded-full ${styles.badge}`} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
