import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Lock, Mail, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('demo@furniro.com');
  const [password, setPassword] = useState('password123');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/account';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please enter both email and password', 'error');
      return;
    }

    login(email, password);
    showToast('Welcome back to Furniro!', 'success', 'Signed In');
    navigate(from, { replace: true });
  };

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        title="Sign In"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Login' }
        ]}
      />

      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#EAEAE5] shadow-xs space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold text-[#163A2B]">Welcome Back</h2>
            <p className="text-xs text-gray-500">
              Sign in to manage your orders, saved addresses, and designer wishlists.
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

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-gray-700">Password *</label>
                <Link to="/forgot-password" className="text-[11px] font-bold text-[#E5A93C] hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded-sm text-[#163A2B] focus:ring-[#163A2B]" />
                <span>Remember me on this device</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-[#163A2B] hover:bg-[#102B20] text-white py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" /> Sign In
            </button>
          </form>

          <div className="text-center pt-2 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Don't have an account yet?{' '}
              <Link to="/register" className="font-bold text-[#163A2B] hover:underline">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
