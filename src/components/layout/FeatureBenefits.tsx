import React from 'react';
import { Package, CreditCard, Headphones, RotateCcw } from 'lucide-react';

export const FeatureBenefits: React.FC = () => {
  const features = [
    {
      icon: Package,
      title: 'Free Shipping',
      description: 'Free shipping for order above $180'
    },
    {
      icon: CreditCard,
      title: 'Flexible Payment',
      description: 'Multiple secure payment options'
    },
    {
      icon: Headphones,
      title: '24×7 Support',
      description: 'We support online all days.'
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '30-day hassle-free in-home trial'
    }
  ];

  return (
    <section className="py-10 bg-white border-y border-[#EAEAE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div key={index} className="flex items-center gap-4 group">
                <div className="w-13 h-13 rounded-2xl bg-[#FFF9ED] border border-[#F5E2B8] flex items-center justify-center text-[#E5A93C] shrink-0 group-hover:bg-[#163A2B] group-hover:text-white transition-all duration-300">
                  <Icon className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px] group-hover:text-[#163A2B] transition-colors">
                    {feat.title}
                  </h4>
                  <p className="text-gray-500 text-xs mt-0.5 leading-snug">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
