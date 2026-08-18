import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useToast } from '../context/ToastContext';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    showToast('Password recovery instructions sent to your email!', 'success');
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Reset Password"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Forgot Password' }
        ]}
      />

      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-6">
          {submitted ? (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#163A2B]">Check Your Inbox</h2>
              <p className="text-xs text-gray-500 leading-relaxed">
                We've sent password reset instructions to <strong className="text-gray-900">{email}</strong>.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#163A2B] hover:underline pt-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-extrabold text-[#163A2B]">Forgot Password?</h2>
                <p className="text-xs text-gray-500">
                  Enter your registered email address and we'll send you a link to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#163A2B] hover:bg-[#102B20] text-white py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-[1.02]"
                >
                  Send Reset Link
                </button>
              </form>

              <div className="text-center pt-2 border-t border-gray-100">
                <Link to="/login" className="inline-flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-[#163A2B]">
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Login
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
