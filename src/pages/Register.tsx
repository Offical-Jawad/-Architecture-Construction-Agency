import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(true);

  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('Please fill out all fields', 'error');
      return;
    }
    if (!agreed) {
      showToast('Please accept the terms and conditions', 'error');
      return;
    }

    register(name, email, password);
    showToast('Account created successfully!', 'success', 'Welcome');
    navigate('/account');
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Register"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Register' }
        ]}
      />

      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold text-[#163A2B]">Create Your Account</h2>
            <p className="text-xs text-gray-500">
              Join Furniro to receive exclusive furniture drops and trade discounts.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@domain.com"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 rounded-sm text-[#163A2B] focus:ring-[#163A2B]"
              />
              <label htmlFor="terms" className="text-xs text-gray-500 leading-tight">
                I agree to the <Link to="/terms" target="_blank" className="text-[#163A2B] font-bold underline hover:text-[#E5A93C]">Terms of Service</Link> and <Link to="/privacy-policy" target="_blank" className="text-[#163A2B] font-bold underline hover:text-[#E5A93C]">Privacy Policy</Link>.
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#163A2B] hover:bg-[#102B20] text-white py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" /> Create Account
            </button>
          </form>

          <div className="text-center pt-2 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-[#163A2B] hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
