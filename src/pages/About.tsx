import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Trees, ShieldCheck, HeartHandshake, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { SafeImage } from '../components/ui/SafeImage';

export const About: React.FC = () => {
  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="About Us"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Our Legacy</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#163A2B] tracking-tight leading-tight">
              Crafting Enduring Elegance for Modern Living
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Founded in 2012 by master woodworkers and architectural designers, Furniro began with a singular conviction: furniture should be created to withstand generations of daily joy, not discarded after seasonal trends fade.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Every curve of our armchairs, every hand-planed dining table edge, and every precision-engineered joint reflects decades of artisan dedication. We combine sustainable European forestry with cutting-edge ergonomic engineering.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <span className="block text-3xl font-extrabold text-[#163A2B]">50,000+</span>
                <span className="text-xs text-gray-500 font-medium">Homes Furnished Worldwide</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-[#163A2B]">100%</span>
                <span className="text-xs text-gray-500 font-medium">FSC-Certified Hardwoods</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="rounded-3xl overflow-hidden shadow-md aspect-4/5">
              <SafeImage
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
                alt="Woodworking workshop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-md aspect-4/5 mt-8">
              <SafeImage
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
                alt="Modern finished living room"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="bg-[#FAF9F5] rounded-3xl p-8 sm:p-12 border border-[#EAEAE5] space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— The Furniro Standard</span>
            <h3 className="text-3xl font-extrabold text-[#163A2B]">What Sets Our Craft Apart</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <Trees className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-base text-gray-900">Sustainable Sourcing</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                We only harvest solid white oak, walnut, and beech from sustainably replenished European forests where two trees are planted for every one used.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-base text-gray-900">Master Joinery</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Traditional mortise-and-tenon joints, hand-rubbed organic plant waxes, and precision doweling ensure zero structural wobbling or squeaks over decades.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-base text-gray-900">10-Year Warranty</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                We stand behind our work with an ironclad 10-year comprehensive structural frame warranty and complimentary replacement hardware.
              </p>
            </div>
          </div>
        </div>

        {/* Master Artisans */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E5A93C]">— Design Leadership</span>
            <h3 className="text-3xl font-extrabold text-[#163A2B]">Meet Our Master Designers</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                name: 'Henrik Lindqvist',
                role: 'Head of Furniture Architecture',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
                bio: 'Former Copenhagen Guild Master with 20+ years sculpturing curved timber seating.'
              },
              {
                name: 'Elena Rostova',
                role: 'Director of Textiles & Upholstery',
                image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
                bio: 'Specialist in organic natural linen blends and stain-repellent bouclé fabrics.'
              },
              {
                name: 'Marcus Vance',
                role: 'Chief Ergonomics Engineer',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
                bio: 'Biomechanical ergonomics researcher designing supportive spinal contours.'
              }
            ].map((member) => (
              <div key={member.name} className="bg-white rounded-3xl p-6 border border-[#EAEAE5] shadow-xs text-center space-y-4">
                <SafeImage src={member.image} alt={member.name} className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-[#FAF9F5] shadow-xs" />
                <div>
                  <h4 className="font-extrabold text-base text-gray-900">{member.name}</h4>
                  <span className="text-xs font-bold text-[#E5A93C] block mt-0.5">{member.role}</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <FeatureBenefits />
    </div>
  );
};
