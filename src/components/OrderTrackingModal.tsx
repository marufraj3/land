import React, { useState } from 'react';
import { Search, Package, Clock, CheckCircle, Truck, XCircle, AlertCircle, Phone, MapPin, X } from 'lucide-react';

interface TrackedOrder {
  id: string;
  orderDate: string;
  fullName: string;
  mobileNumber: string;
  address: string;
  cityArea: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
  productPrice: number;
  upsellAdded?: boolean;
  upsellPrice?: number;
  deliveryFee: number;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Cancelled';
}

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ isOpen, onClose }) => {
  const [phoneOrId, setPhoneOrId] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [orders, setOrders] = useState<TrackedOrder[]>([]);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = phoneOrId.trim();
    if (!query) {
      setError('মোবাইল নম্বর অথবা অর্ডার আইডি লিখুন');
      return;
    }
    setError('');
    setLoading(true);
    setSearched(true);

    try {
      const res = await fetch(`/api/public/orders/track?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (res.ok) {
        setOrders(data.orders || []);
      } else {
        setError(data.message || 'অর্ডার তথ্য লোড করতে সমস্যা হয়েছে');
        setOrders([]);
      }
    } catch {
      setError('নেটওয়ার্ক সমস্যা হয়েছে, আবার চেষ্টা করুন');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            <Clock className="w-3.5 h-3.5" /> প্রসেসিং হচ্ছে (Pending)
          </span>
        );
      case 'Confirmed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
            <CheckCircle className="w-3.5 h-3.5" /> কনফার্মড (Confirmed)
          </span>
        );
      case 'Shipped':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            <Truck className="w-3.5 h-3.5" /> ডেলিভারির জন্য পাঠানো হয়েছে (Shipped)
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
            <XCircle className="w-3.5 h-3.5" /> বাতিল করা হয়েছে (Cancelled)
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">আপনার অর্ডার ট্র্যাক করুন</h2>
            <p className="text-sm text-gray-500">আপনার অর্ডার করার সময় ব্যবহৃত মোবাইল নম্বর দিয়ে অর্ডারের বর্তমান অবস্থা জানুন</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={phoneOrId}
                onChange={(e) => setPhoneOrId(e.target.value)}
                placeholder="আপনার ১১ ডিজিট মোবাইল নম্বর লিখুন (যেমন: 01700000000)"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-rose-600 to-amber-600 text-white font-semibold rounded-2xl shadow-md hover:shadow-lg disabled:opacity-60 transition-all flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? 'খোঁজা হচ্ছে...' : 'ট্র্যাক করুন'}</span>
            </button>
          </div>
          {error && (
            <div className="flex items-center gap-2 text-rose-600 text-sm mt-2 font-medium">
              <AlertCircle className="w-4 h-4" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {searched && !loading && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-gray-100">
                <Package className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-600 font-medium">কোনো অর্ডার পাওয়া যায়নি</p>
                <p className="text-xs text-gray-400 mt-1">মোবাইল নম্বরটি সঠিক আছে কিনা যাচাই করুন অথবা আমাদের হেল্পলাইনে কল করুন</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-2xl p-5 hover:border-rose-200 transition-colors bg-white shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100 mb-3">
                    <div>
                      <span className="text-xs text-gray-400 uppercase font-mono">অর্ডার আইডি:</span>
                      <span className="ml-1 font-mono font-bold text-gray-800">#{order.id.slice(0, 8)}</span>
                      <span className="text-xs text-gray-400 ml-3">
                        তারিখ: {new Date(order.orderDate).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    {getStatusBadge(order.status)}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 mb-1">
                        <strong className="text-gray-800">নাম:</strong> {order.fullName}
                      </p>
                      <p className="text-gray-600 mb-1 flex items-start gap-1">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <span>{order.address} ({order.cityArea === 'inside_dhaka' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'})</span>
                      </p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-xl">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>কালার: <strong>{order.selectedColor}</strong></span>
                        <span>সাইজ: <strong>{order.selectedSize}</strong></span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>পরিমাণ: <strong>{order.quantity} পিস</strong></span>
                        <span>ডেলিভারি চার্জ: <strong>৳{order.deliveryFee}</strong></span>
                      </div>
                      {order.upsellAdded && (
                        <div className="flex justify-between text-xs text-emerald-700 bg-emerald-50 px-2 py-1 rounded my-1 font-medium">
                          <span>+ ম্যাচিং ইনার/হিজাব অ্যাড-অন:</span>
                          <span>৳{order.upsellPrice || 290}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center text-sm font-bold text-rose-600 pt-2 border-t border-gray-200 mt-2">
                        <span>মোট বিল (COD):</span>
                        <span>৳{order.totalAmount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
