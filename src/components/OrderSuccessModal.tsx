import React from 'react';
import { CheckCircle2, ShoppingBag, Phone, Printer, MessageCircle, X, ShieldCheck } from 'lucide-react';
import { CustomerOrder, ProductConfig } from '../types';

interface OrderSuccessModalProps {
  order: CustomerOrder;
  config: ProductConfig;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, config, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative max-w-lg w-full bg-white rounded-xs overflow-hidden shadow-2xl border border-gray-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-[#800000] text-white p-6 text-center space-y-2 border-b border-rose-950">
          <div className="w-14 h-14 rounded-full bg-amber-300 text-[#111111] flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h2 className="text-xl font-bold uppercase tracking-wide text-white">
            অর্ডার সফল হয়েছে!
          </h2>
          <p className="text-xs text-white/80">
            অর্ডার আইডি: <strong className="text-amber-300 font-mono text-sm">{order.id}</strong>
          </p>
        </div>

        {/* Receipt Content */}
        <div className="p-6 space-y-5 text-[#111111] text-xs sm:text-sm">
          
          <div className="bg-gray-50 p-4 rounded-xs border border-gray-200 space-y-2">
            <div className="flex justify-between border-b border-gray-200 pb-2 font-bold text-[#111111]">
              <span className="uppercase">অর্ডার বিবরণী (ORDER RECEIPT):</span>
              <span>{order.orderDate}</span>
            </div>

            <div className="space-y-1.5 pt-1 text-gray-700">
              <div className="flex justify-between">
                <span className="font-semibold">ক্রেতার নাম:</span>
                <span className="font-bold text-[#111111]">{order.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">মোবাইল নম্বর:</span>
                <span className="font-bold text-[#111111]">{order.mobileNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">ঠিকানা:</span>
                <span className="font-medium text-[#111111] text-right max-w-[200px] truncate">
                  {order.address}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">পছন্দকৃত কালার:</span>
                <span className="font-bold text-[#800000]">{order.selectedColor}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">সাইজ:</span>
                <span className="font-bold text-[#800000]">{order.selectedSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">পরিমাণ:</span>
                <span className="font-bold text-[#111111]">{order.quantity} পিস</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-2 space-y-1">
              <div className="flex justify-between">
                <span>পণ্য মূল্য:</span>
                <span>৳{order.productPrice}</span>
              </div>
              <div className="flex justify-between text-emerald-800">
                <span>ডেলিভারি চার্জ:</span>
                <span>{order.deliveryFee === 0 ? 'ফ্রি' : `৳${order.deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-black text-[#800000] pt-1 border-t border-gray-200">
                <span className="uppercase">মোট পেমেন্ট (ক্যাশ অন ডেলিভারি):</span>
                <span className="text-xl text-[#800000]">৳{order.totalAmount}</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-50 rounded-xs border border-amber-200 text-xs text-stone-700 space-y-1">
            <p className="font-bold text-amber-950 flex items-center gap-1 uppercase text-[11px]">
              <ShieldCheck className="w-4 h-4 text-amber-700 inline" />
              ক্যাশ অন ডেলিভারি নির্দেশনা:
            </p>
            <p className="text-[11px]">
              আমাদের কাস্টমার কেয়ার প্রতিনিধি খুব শীঘ্রই আপনার মোবাইলে কল করে অর্ডারটি কনফার্ম করবে। ডেলিভারি বয় আসার পর কাপড় দেখে তারপর টাকা পরিশোধ করুন।
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handlePrint}
              className="py-2.5 px-3 bg-gray-100 hover:bg-gray-200 text-[#111111] font-bold rounded-xs flex items-center justify-center gap-1.5 transition text-xs border border-gray-300 uppercase tracking-wider"
            >
              <Printer className="w-4 h-4" />
              <span>প্রিন্ট করুন</span>
            </button>

            <a
              href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
                `হ্যালো, আমার অর্ডার আইডি ${order.id} সম্পর্কে আপডেট জানতে চাই।`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xs flex items-center justify-center gap-1.5 transition text-xs shadow-xs uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপ</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-[#111111] hover:bg-black text-white font-bold uppercase tracking-widest rounded-xs transition text-xs shadow-xs border border-stone-800"
          >
            ধন্যবাদ, কেনাকাটা চালিয়ে যান
          </button>

        </div>

      </div>
    </div>
  );
};
