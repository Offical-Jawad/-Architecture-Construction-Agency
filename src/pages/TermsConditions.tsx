import React from 'react';
import { Scale, CheckCircle2, ShieldAlert, CreditCard, RefreshCw, Truck, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { Link } from 'react-router-dom';

export const TermsConditions: React.FC = () => {
  const lastUpdated = 'August 18, 2026';

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Terms & Conditions"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Terms & Conditions' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header Alert Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C] flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[#163A2B]" /> User Agreement & Legal Terms
            </span>
            <span className="text-xs text-gray-500 font-medium">Updated: {lastUpdated}</span>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Welcome to <strong className="text-gray-900">Furniro / Furniture</strong>. These Terms and Conditions govern your access to and use of our online store, digital catalog, physical delivery services, and custom furniture craftsmanship. By accessing our platform or placing an order, you agree to be bound by these provisions.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          
          {/* Section 1: Orders and Pricing */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <CreditCard className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">1. Orders, Pricing & Payment</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>All prices shown are in USD unless otherwise specified. We reserve the right to correct typographical pricing errors prior to dispatching goods.</p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                <li><strong className="text-gray-900">Order Acceptance:</strong> Your order constitutes an offer to purchase. An order is confirmed only upon the generation of an official Order Confirmation with an assigned tracking number.</li>
                <li><strong className="text-gray-900">Payment Authorization:</strong> We accept all major credit cards, Apple Pay, PayPal, and interest-free installment plans. Your card is charged upon checkout confirmation.</li>
                <li><strong className="text-gray-900">Taxes & Freight:</strong> Applicable sales taxes and white-glove delivery options are calculated and clearly shown prior to your final authorization.</li>
              </ul>
            </div>
          </div>

          {/* Section 2: Custom Orders & Craftsmanship */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <CheckCircle2 className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">2. Natural Wood Variation & Custom Builds</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>
                Our pieces are handcrafted from solid, organic hardwoods (European Oak, American Walnut). Natural characteristics such as subtle wood grain variations, knot patterns, and seasonal temperature expansion are the hallmark of authentic timber and do not constitute manufacturing defects.
              </p>
              <p>
                For custom or bespoke dimension orders, fabrication begins immediately after CAD design approval. Custom orders cannot be canceled or modified after 48 hours of initial deposit.
              </p>
            </div>
          </div>

          {/* Section 3: Delivery & Transit Logistics */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <Truck className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">3. Shipping & Delivery Responsibilities</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>
                It is the customer's responsibility to ensure that doorways, stairwells, and elevators can accommodate the dimensions of large freight furniture. If an item cannot physically enter the residence due to building clearance limitations, standard freight return deductions apply.
              </p>
              <p>
                For White-Glove deliveries, the recipient must inspect the items prior to signing the delivery receipt. Any noticeable transit discrepancies must be noted directly on the bill of lading.
              </p>
            </div>
          </div>

          {/* Section 4: Returns & 10-Year Warranty */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <RefreshCw className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">4. Returns, Trials & Warranty</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>
                Standard in-stock catalog items are eligible for our 30-Day Risk-Free In-Home Trial. Returned items must remain in like-new condition. All frames feature our 10-Year Comprehensive Structural Warranty against joint or timber failures under normal residential usage.
              </p>
            </div>
          </div>

          {/* Section 5: Limitation of Liability */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <ShieldAlert className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">5. Limitation of Liability</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>
                To the fullest extent permissible by applicable law, Furniro shall not be liable for indirect, incidental, or consequential damages resulting from product use or delivery delays caused by extreme weather, freight strikes, or customs inspections.
              </p>
            </div>
          </div>

          {/* Questions Contact */}
          <div className="bg-[#FAF9F5] rounded-3xl p-8 border border-[#EAEAE5] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-extrabold text-base text-[#163A2B]">Need Legal or Terms Clarification?</h4>
              <p className="text-xs sm:text-sm text-gray-500">Our customer relations and legal team are available Monday – Friday.</p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#163A2B] hover:bg-[#234F3A] text-white rounded-full text-xs font-extrabold transition-all shrink-0 inline-flex items-center gap-2 shadow-xs"
            >
              Contact Legal Support <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
