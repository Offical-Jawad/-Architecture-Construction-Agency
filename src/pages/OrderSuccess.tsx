import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, Home, Calendar, Truck, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import confetti from 'canvas-confetti';

export const OrderSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') || 'FRN-784920';

  useEffect(() => {
    // Launch celebratory confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  }, []);

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Order Confirmation"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Checkout', path: '/checkout' },
          { label: 'Order Received' }
        ]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EAEAE5] shadow-sm text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">
              Payment Completed Successfully
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#163A2B]">
              Thank You For Your Order!
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
              We have received your order and our artisan workshop has begun preparing your furniture pieces with utmost care.
            </p>
          </div>

          {/* Receipt Info Card */}
          <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
            <div>
              <span className="block text-[11px] text-gray-400 font-bold uppercase">Order Number:</span>
              <strong className="text-xs sm:text-sm text-[#163A2B]">{orderId}</strong>
            </div>
            <div>
              <span className="block text-[11px] text-gray-400 font-bold uppercase">Date:</span>
              <strong className="text-xs sm:text-sm text-gray-900">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</strong>
            </div>
            <div>
              <span className="block text-[11px] text-gray-400 font-bold uppercase">Estimated Delivery:</span>
              <strong className="text-xs sm:text-sm text-emerald-700">3 - 5 Business Days</strong>
            </div>
            <div>
              <span className="block text-[11px] text-gray-400 font-bold uppercase">Shipping:</span>
              <strong className="text-xs sm:text-sm text-gray-900">White-Glove Courier</strong>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={`/track-order?orderId=${orderId}`}
              className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
            >
              <Truck className="w-4 h-4" /> Track My Order
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#FAF9F5] hover:bg-gray-100 text-gray-800 border border-gray-200 px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm transition-colors"
            >
              <Home className="w-4 h-4" /> Back to Home
            </Link>
          </div>
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
