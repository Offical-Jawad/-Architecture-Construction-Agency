import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { motion, AnimatePresence } from 'motion/react';

export const NewsletterModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const hasSeen = sessionStorage.getItem('furniro_newsletter_shown');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('furniro_newsletter_shown', 'true');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email address', 'error');
      return;
    }
    if (!agreed) {
      showToast('Please accept the terms and privacy policy', 'error');
      return;
    }

    showToast('Thank you for subscribing! Your 25% discount code is SAVE25.', 'success', 'Subscribed');
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-[#E8E7E1] overflow-hidden grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close Button Top Right (Gold circle with X matching screenshot 2) */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F5B041] hover:bg-[#E5A93C] text-[#163A2B] flex items-center justify-center transition-colors z-20 shadow-md"
            aria-label="Close newsletter popup"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Left Side Furniture Living Room Image */}
          <div className="relative hidden md:block h-full min-h-[360px]">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
              alt="Cozy modern living room"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Right Side Form Content */}
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5A93C] mb-1">
              — Subscribe To Our Newsletter
            </span>
            <h3 className="text-2xl font-extrabold text-[#163A2B] tracking-tight mb-2">
              Get Weekly Newsletter
            </h3>
            <p className="text-xs text-gray-500 mb-5 leading-relaxed">
              Sign up today and get <strong className="text-gray-900">25% OFF</strong> on your first designer furniture order.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Your Name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#163A2B] bg-[#FAF9F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Email Address"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-hidden focus:border-[#163A2B] bg-[#FAF9F5]"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="agree-terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 rounded-sm border-gray-300 text-[#163A2B] focus:ring-[#163A2B]"
                />
                <label htmlFor="agree-terms" className="text-[11px] text-gray-600 leading-tight">
                  Agree with <Link to="/terms" onClick={() => setIsOpen(false)} className="underline font-semibold text-[#163A2B] hover:text-[#E5A93C]">Terms & Condition</Link> and <Link to="/privacy-policy" onClick={() => setIsOpen(false)} className="underline font-semibold text-[#163A2B] hover:text-[#E5A93C]">Privacy Policy</Link>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#163A2B] hover:bg-[#102B20] text-white font-bold text-xs rounded-xl shadow-md transition-colors mt-2"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
