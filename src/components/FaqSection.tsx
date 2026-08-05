import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqSectionProps {
  faqs: FaqItem[];
  whatsappNumber: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ faqs, whatsappNumber }) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-8 sm:py-12 bg-white border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#800000] bg-gray-50 px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            সাধারণ জিজ্ঞাসা (FAQ)
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            অর্ডার করার আগে আপনার মনের প্রশ্নসমূহ
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            যেকোনো তথ্যের জন্য নিচের প্রশ্নগুলোতে ক্লিক করে বিস্তারিত উত্তর জেনে নিন:
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-2.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-gray-50 border border-gray-200 rounded-xs overflow-hidden transition"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-4 flex items-center justify-between gap-3 font-bold text-[#111111] hover:text-[#800000] transition text-xs sm:text-sm uppercase tracking-wide"
                >
                  <span>{faq.question}</span>
                  <span className="w-6 h-6 rounded-xs bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 text-[#111111]">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-200/80 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xs flex flex-wrap items-center justify-between gap-3 text-xs text-[#111111]">
          <div>
            <p className="font-bold uppercase tracking-wider text-[#800000]">আরো কোনো প্রশ্ন আছে?</p>
            <p className="text-gray-500 text-xs mt-0.5">আমাদের কাস্টমার কেয়ার প্রতিনিধির সাথে সরাসরি কথা বলুন</p>
          </div>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('হ্যালো, আমি আপনার ড্রেস সম্পর্কে বিস্তারিত জানতে চাই!')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold uppercase tracking-wider px-4 py-2 rounded-xs flex items-center gap-2 transition text-xs shadow-2xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>হোয়াটসঅ্যাপে চ্যাট করুন</span>
          </a>
        </div>

      </div>
    </section>
  );
};
