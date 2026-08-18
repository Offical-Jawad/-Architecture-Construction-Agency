import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumbs }) => {
  return (
    <div className="relative bg-[#F4F3EE] py-12 md:py-16 overflow-hidden border-b border-[#E8E7E1]">
      {/* Subtle decorative dot pattern */}
      <div 
        className="absolute inset-0 opacity-25 pointer-events-none" 
        style={{ 
          backgroundImage: 'radial-gradient(#163A2B 1.2px, transparent 1.2px)', 
          backgroundSize: '24px 24px' 
        }} 
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#163A2B] tracking-tight mb-3">
          {title}
        </h1>

        <nav className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-gray-500">
          {breadcrumbs.map((item, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <React.Fragment key={index}>
                {item.path && !isLast ? (
                  <Link to={item.path} className="hover:text-[#163A2B] transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? 'text-gray-900 font-semibold' : ''}>
                    {item.label}
                  </span>
                )}
                {!isLast && <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
