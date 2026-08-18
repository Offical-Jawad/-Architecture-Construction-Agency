import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';

export const NotFound: React.FC = () => {
  return (
    <div className="space-y-12 pb-16">
      <PageHeader
        title="404 Page Not Found"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: '404' }
        ]}
      />

      <div className="max-w-md mx-auto px-4 text-center space-y-6 py-12">
        <div className="text-8xl font-black text-[#163A2B] tracking-tight">404</div>
        <h2 className="text-2xl font-extrabold text-gray-900">Oops! Room Not Found</h2>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          The page you are looking for might have been moved, renamed, or is temporarily unavailable.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#163A2B] hover:bg-[#102B20] text-white px-8 py-3.5 rounded-full font-bold text-xs sm:text-sm shadow-md transition-transform hover:scale-105"
          >
            <Home className="w-4 h-4" /> Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};
