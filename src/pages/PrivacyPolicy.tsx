import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, Bell, Globe, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { Link } from 'react-router-dom';

export const PrivacyPolicy: React.FC = () => {
  const lastUpdated = 'August 18, 2026';

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Privacy Policy' }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Intro Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" /> Data Protection & Security
            </span>
            <span className="text-xs text-gray-500 font-medium">Effective Date: {lastUpdated}</span>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            At <strong className="text-gray-900">Furniro / Furniture</strong>, we respect your personal privacy and are committed to protecting your personal data. This Privacy Policy outlines how we collect, store, utilize, and protect your information when you browse our website, place an order for furniture, or interact with our design concierge team.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8">
          
          {/* Section 1 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <FileText className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">1. Information We Collect</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>We collect information you provide directly to us when you make a transaction, register an account, subscribe to newsletters, or submit design inquiries:</p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                <li><strong className="text-gray-900">Contact & Identity:</strong> Full name, billing and residential shipping address, email address, phone number.</li>
                <li><strong className="text-gray-900">Payment Data:</strong> Payment card tokenizations, transaction records (handled securely via PCI-DSS compliant payment gateways).</li>
                <li><strong className="text-gray-900">Order & Delivery Details:</strong> Furniture items purchased, wood finish and fabric selections, room dimensions, delivery access notes.</li>
                <li><strong className="text-gray-900">Technical & Device Data:</strong> IP address, browser type, device identifiers, and cookie-based browsing behavior.</li>
              </ul>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <Eye className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">2. How We Use Your Information</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>We use your personal data strictly for transparent operational and customer service objectives:</p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                <li>Fulfilling, packaging, and dispatching your furniture orders with white-glove couriers.</li>
                <li>Sending order confirmation receipts, shipment milestone tracking, and delivery appointment bookings.</li>
                <li>Managing your customer account, warranty registrations, and verified product reviews.</li>
                <li>Responding to custom dimensions, CAD inquiries, and interior styling consultations.</li>
                <li>Protecting against fraudulent transactions and maintaining the security of our platform.</li>
              </ul>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <Lock className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">3. Data Security & Storage</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>
                We implement industry-standard 256-bit SSL encryption protocols to safeguard your personal and financial credentials. We never sell, rent, or lease your private information to third-party advertising brokers. Data is shared exclusively with verified operational partners (such as our white-glove freight carriers and secure payment processors) solely to fulfill your furniture order.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#163A2B]">
              <div className="w-10 h-10 rounded-2xl bg-[#FAF9F5] flex items-center justify-center border border-gray-100">
                <Globe className="w-5 h-5 text-[#163A2B]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-gray-900">4. Your Rights & Choices (GDPR & CCPA)</h3>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed space-y-3 pl-13">
              <p>Regardless of your geographic location, you retain the following rights regarding your data:</p>
              <ul className="list-disc list-inside space-y-1.5 text-gray-700">
                <li><strong className="text-gray-900">Access:</strong> Request a complete electronic copy of your personal data file.</li>
                <li><strong className="text-gray-900">Correction:</strong> Update or modify any inaccurate address or contact details directly in your account dashboard.</li>
                <li><strong className="text-gray-900">Deletion (Right to be Forgotten):</strong> Request the permanent deletion of your account and customer records.</li>
                <li><strong className="text-gray-900">Opt-Out:</strong> Unsubscribe from marketing promotions or email newsletters at any time via the one-click footer link.</li>
              </ul>
            </div>
          </div>

          {/* Contact Privacy Officer */}
          <div className="bg-[#FAF9F5] rounded-3xl p-8 border border-[#EAEAE5] space-y-3">
            <h4 className="font-extrabold text-sm sm:text-base text-[#163A2B]">Questions About Your Privacy?</h4>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              If you have any questions, complaints, or data deletion requests, please contact our dedicated Privacy & Security Compliance Officer at <strong className="text-gray-900">privacy@furniro.design</strong> or call <strong className="text-gray-900">+1 (800) 456-7890</strong>.
            </p>
            <div className="pt-2">
              <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-bold text-[#163A2B] hover:text-[#E5A93C] transition-colors">
                Contact Data Concierge <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
