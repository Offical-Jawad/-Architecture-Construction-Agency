import React from 'react';
import { RotateCcw, PackageCheck, Truck, ShieldCheck, HelpCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { Link } from 'react-router-dom';

export const ReturnPolicy: React.FC = () => {
  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Return & Refund Policy"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Return Policy' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Trial Guarantee Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C] flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4 text-emerald-700" /> 30-Day Risk-Free In-Home Trial
            </span>
            <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              100% Satisfaction Guarantee
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
              We want you to love your furniture in your own home.
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              We believe furniture cannot be evaluated in a few minutes. You need to touch the hand-rubbed timber finish, feel the depth of the bouclé cushions, and see how the piece lives in your natural morning light. That’s why we give you a full <strong className="text-gray-900">30 days</strong> to test and experience your pieces.
            </p>
          </div>

          {/* 3 Step Process */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-gray-100 space-y-2">
              <div className="w-7 h-7 rounded-full bg-[#163A2B] text-white flex items-center justify-center font-bold text-xs">
                1
              </div>
              <h4 className="font-bold text-sm text-gray-900">Request Return</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Initiate your return online through your Account or email our concierge.
              </p>
            </div>

            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-gray-100 space-y-2">
              <div className="w-7 h-7 rounded-full bg-[#163A2B] text-white flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h4 className="font-bold text-sm text-gray-900">Courier Pickup</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                We coordinate a convenient pickup time directly from inside your home.
              </p>
            </div>

            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-gray-100 space-y-2">
              <div className="w-7 h-7 rounded-full bg-[#163A2B] text-white flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h4 className="font-bold text-sm text-gray-900">Prompt Refund</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Receive full refund to your original payment card within 3–7 business days.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Policy Breakdown */}
        <div className="space-y-8">
          
          {/* Eligibility */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <PackageCheck className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">Return Eligibility Criteria</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Returns must be requested within <strong>30 calendar days</strong> of the verified carrier delivery timestamp.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Items must be in like-new condition, free of pet dander, liquid spills, smoke odors, or structural alterations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Parcel decor items (lighting, rugs, pillows) must include their original inner packing boxes.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Freight & Restocking Fees */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <Truck className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">Return Shipping & Logistics Costs</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>We maintain full transparency with zero hidden restocking penalties:</p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                <li><strong className="text-gray-900">Parcel & Decor Items:</strong> 100% Free returns with a prepaid return shipping label.</li>
                <li><strong className="text-gray-900">Large Freight Furniture (Sofas, Beds, Tables):</strong> Flat $99 pickup fee deducted from the refund to offset dedicated two-person freight truck retrieval.</li>
                <li><strong className="text-gray-900">Damaged or Defective Deliveries:</strong> 100% Free replacement or full refund with zero deductions.</li>
              </ul>
            </div>
          </div>

          {/* Non-returnable Items */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <ShieldCheck className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">Non-Returnable & Custom Items</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>The following items are excluded from our 30-day trial:</p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                <li>Custom-dimension furniture fabricated specifically to customer CAD blueprints.</li>
                <li>Pieces upholstered using Customer's Own Material (COM / COL).</li>
                <li>Items marked as "Final Sale / Floor Sample Clearance" at checkout.</li>
              </ul>
            </div>
          </div>

          {/* Quick FAQ link and support */}
          <div className="bg-[#FAF9F5] rounded-3xl p-8 border border-[#EAEAE5] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-extrabold text-base text-[#163A2B] flex items-center justify-center sm:justify-start gap-1.5">
                <HelpCircle className="w-4 h-4 text-[#E5A93C]" /> Have questions about returning an order?
              </h4>
              <p className="text-xs sm:text-sm text-gray-500">Read our FAQ or contact our live concierge team for instant help.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/faq"
                className="px-5 py-2.5 bg-white hover:bg-gray-100 text-gray-800 rounded-full text-xs font-bold border border-gray-200 transition-all inline-flex items-center gap-1.5"
              >
                View FAQ
              </Link>
              <Link
                to="/account"
                className="px-5 py-2.5 bg-[#163A2B] hover:bg-[#234F3A] text-white rounded-full text-xs font-extrabold transition-all inline-flex items-center gap-1.5 shadow-xs"
              >
                Go to My Orders <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
