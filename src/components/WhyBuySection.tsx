import React from 'react';
import { Award, Sparkles, HeartHandshake, Crown, Clock, Smile, CheckCircle } from 'lucide-react';
import { ProductConfig } from '../types';

interface WhyBuySectionProps {
  features: ProductConfig['whyBuyFeatures'];
}

export const WhyBuySection: React.FC<WhyBuySectionProps> = ({ features }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#800000]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#800000]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#800000]" />;
      case 'Crown':
        return <Crown className="w-5 h-5 text-[#800000]" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-[#800000]" />;
      case 'Smile':
      default:
        return <Smile className="w-5 h-5 text-[#800000]" />;
    }
  };

  return (
    <section className="py-8 sm:py-12 bg-gray-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        
        {/* Section Title */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-white px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            কেন আমাদের ড্রেসটি সেরা?
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            প্রিমিয়াম কোয়ালিটির বিশেষ বৈশিষ্ট্যসমূহ
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            বাজারে পাওয়া সাধারণ কাপড়ের সাথে আমাদের এই রাজকীয় কালেকশনের মূল পার্থক্যসমূহ:
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-xs border border-gray-200/80 shadow-2xs hover:shadow-xs transition duration-200 space-y-2.5 group hover:border-[#800000]"
            >
              <div className="w-10 h-10 rounded-full bg-[#800000]/10 flex items-center justify-center border border-[#800000]/20 group-hover:bg-[#800000] group-hover:text-white transition-colors">
                {getIcon(feat.icon)}
              </div>
              <h3 className="text-sm font-bold uppercase text-[#111111] flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-[#800000] flex-shrink-0" />
                <span>{feat.title}</span>
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
