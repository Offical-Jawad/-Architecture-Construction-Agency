import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User, Search, Tag } from 'lucide-react';
import { blogs } from '../data/blogs';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { SafeImage } from '../components/ui/SafeImage';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Interior Design', 'Living Room', 'Ergonomics', 'Sustainability', 'Furniture Care', 'Lighting'];

  const filteredBlogs = blogs.filter((b) => {
    if (selectedCategory !== 'All' && b.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return b.title.toLowerCase().includes(q) || b.summary.toLowerCase().includes(q) || b.tags.some(t => t.toLowerCase().includes(q));
    }
    return true;
  });

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title="Our Blog & Journal"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blog' }
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Filters & Search Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-[#EAEAE5] shadow-xs">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#163A2B] text-white shadow-xs'
                    : 'bg-[#FAF9F5] text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search design articles..."
              className="w-full pl-9 pr-4 py-2 rounded-full border border-gray-200 text-xs bg-[#FAF9F5] focus:outline-hidden focus:border-[#163A2B]"
            />
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAEAE5] shadow-xs group hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-gray-100">
                <SafeImage
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-[#F5B041] text-[#163A2B] text-[11px] font-extrabold px-3 py-1 rounded-full shadow-xs">
                  {blog.date}
                </div>
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  {blog.readTime}
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold">
                    <span>By {blog.author.name}</span>
                    <span>•</span>
                    <span className="text-[#E5A93C] font-bold">{blog.category}</span>
                  </div>

                  <h3 className="font-extrabold text-lg text-gray-900 group-hover:text-[#163A2B] transition-colors line-clamp-2 leading-snug">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    to={`/blog/${blog.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#163A2B] hover:text-[#E5A93C] transition-colors"
                  >
                    Read Full Story <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FeatureBenefits />
    </div>
  );
};
