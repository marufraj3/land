import React from 'react';
import { Banknote, ShieldCheck, RotateCcw, Truck } from 'lucide-react';
import { ProductConfig } from '../types';

interface TrustBadgesProps {
  badges: ProductConfig['trustBadges'];
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({ badges }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Banknote':
        return <Banknote className="w-5 h-5 text-[#800000]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#800000]" />;
      case 'RotateCcw':
        return <RotateCcw className="w-5 h-5 text-[#800000]" />;
      case 'Truck':
      default:
        return <Truck className="w-5 h-5 text-[#800000]" />;
    }
  };

  return (
    <section className="py-5 bg-gray-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className="bg-white p-3.5 sm:p-4 rounded-xs border border-gray-200/80 shadow-2xs hover:shadow-xs transition flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-[#800000]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#800000] group-hover:text-white transition-colors">
                <span className="transition-transform group-hover:scale-105">
                  {getIcon(badge.icon)}
                </span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold uppercase tracking-tight text-[#111111] leading-tight">
                  {badge.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5 leading-snug">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
