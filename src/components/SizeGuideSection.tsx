import React from 'react';
import { Ruler, HelpCircle, CheckCircle2 } from 'lucide-react';
import { SizeOption } from '../types';

interface SizeGuideSectionProps {
  sizes: SizeOption[];
}

export const SizeGuideSection: React.FC<SizeGuideSectionProps> = ({ sizes }) => {
  return (
    <section className="py-8 sm:py-12 bg-gray-50 border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#800000] bg-white px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            সাইজ গাইড চার্ট
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            আপনার সঠিক সাইজটি বেছে নিন
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            বডি ফিটিং ও ঝুল অনুযায়ী পরিমাপ দেখে আপনার জন্য পারফেক্ট সাইজটি সিলেক্ট করুন:
          </p>
        </div>

        {/* Size Chart Table */}
        <div className="bg-white rounded-xs border border-gray-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#800000] text-white font-bold uppercase text-[11px] tracking-wider border-b border-rose-950">
                  <th className="py-3 px-4 text-center">SIZE</th>
                  <th className="py-3 px-4">CHEST (ইঞ্চি)</th>
                  <th className="py-3 px-4">LENGTH (ইঞ্চি)</th>
                  <th className="py-3 px-4">SLEEVE (ইঞ্চি)</th>
                  <th className="py-3 px-4 text-center">FIT TYPE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 font-medium text-[#111111]">
                {sizes.map((sz, idx) => (
                  <tr
                    key={sz.id}
                    className={idx % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50/50 hover:bg-gray-50'}
                  >
                    <td className="py-3 px-4 text-center font-bold text-[#111111] text-sm">
                      <span className="w-7 h-7 rounded-xs bg-[#800000]/10 text-[#800000] inline-flex items-center justify-center font-extrabold border border-[#800000]/20">
                        {sz.name}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#111111] font-bold">{sz.chest}</td>
                    <td className="py-3 px-4">{sz.length}</td>
                    <td className="py-3 px-4">{sz.sleeve}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider">
                        {sz.fit}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sizing Tip Note */}
          <div className="p-4 bg-amber-50/80 border-t border-amber-200 text-xs text-stone-700 flex items-start gap-2.5">
            <HelpCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-950 uppercase tracking-wide">পরিমাপের দিক-নির্দেশনা:</p>
              <p className="text-stone-600 mt-0.5">
                যদি আপনার পরিমাপ দুই সাইজের মাঝামাঝি হয়, তবে একটু লুজ ও আরামদায়ক ফিটিংয়ের জন্য বড় সাইজটি নেওয়া উত্তম। প্রয়োজনে অর্ডারের সময় আমাদের প্রতিনিধি কল দিলে তাদের সাথেও আলোচনা করে নিতে পারবেন।
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
