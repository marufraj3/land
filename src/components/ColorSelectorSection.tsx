import React from 'react';
import { Palette, Check, Sparkles } from 'lucide-react';
import { ColorOption } from '../types';

interface ColorSelectorSectionProps {
  colors: ColorOption[];
  selectedColor: ColorOption;
  onSelectColor: (color: ColorOption) => void;
  onScrollToOrder: () => void;
}

export const ColorSelectorSection: React.FC<ColorSelectorSectionProps> = ({
  colors,
  selectedColor,
  onSelectColor,
  onScrollToOrder,
}) => {
  return (
    <section className="py-8 sm:py-12 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-gray-50 px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            কালার ভ্যারিয়েন্ট
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            আপনার পছন্দের কালারটি নির্বাচন করুন
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            প্রতিটি কালারই অত্যন্ত গর্জিয়াস ও পার্টি ওয়্যার উপযোগী। পছন্দ করে ক্লিক করুন:
          </p>
        </div>

        {/* Color Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {colors.map((color) => {
            const isSelected = selectedColor?.id === color.id;
            return (
              <div
                key={color.id}
                onClick={() => onSelectColor(color)}
                className={`relative rounded-xs overflow-hidden border cursor-pointer transition duration-200 bg-white shadow-2xs hover:shadow-xs ${
                  isSelected
                    ? 'border-2 border-[#800000] ring-1 ring-[#800000]/30'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {/* Image Preview */}
                <div className="aspect-3/4 w-full bg-gray-50 overflow-hidden relative">
                  <img
                    src={color.imageUrl}
                    alt={color.bnName}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                  {/* Hex Color Chip */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/80 text-white px-2 py-1 rounded-xs text-[10px] font-bold">
                    <span
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </div>

                  {isSelected && (
                    <div className="absolute top-2 left-2 bg-[#800000] text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-2xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                      <span>SELECTED</span>
                    </div>
                  )}
                </div>

                {/* Color Name Footer */}
                <div className="p-3 text-center bg-gray-50 border-t border-gray-200">
                  <h4 className="text-xs font-bold text-[#111111] uppercase">{color.bnName}</h4>
                  <p className="text-[10px] text-emerald-700 font-bold uppercase mt-0.5">
                    ● IN STOCK
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center pt-2">
          <button
            onClick={onScrollToOrder}
            className="bg-[#800000] hover:bg-[#600000] text-white text-xs sm:text-sm font-bold uppercase tracking-widest px-6 py-3 rounded-xs transition shadow-xs"
          >
            {selectedColor?.bnName} কালার নিয়ে অর্ডার করুন
          </button>
        </div>

      </div>
    </section>
  );
};
