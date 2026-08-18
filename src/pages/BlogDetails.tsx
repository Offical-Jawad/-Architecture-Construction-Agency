import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, ArrowRight, Share2, Tag, MessageSquare, Send } from 'lucide-react';
import { blogs } from '../data/blogs';
import { PageHeader } from '../components/layout/PageHeader';
import { FeatureBenefits } from '../components/layout/FeatureBenefits';
import { useToast } from '../context/ToastContext';
import { SafeImage } from '../components/ui/SafeImage';

export const BlogDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogs.find((b) => b.id === id) || blogs[0];
  const { showToast } = useToast();

  const [commentName, setCommentName] = useState('');
  const [commentEmail, setCommentEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    {
      id: 'c1',
      name: 'Sophia Laurent',
      date: '3 days ago',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      text: 'This guide completely shifted how we laid out our living room. Pairing low-slung seating with natural linen curtains made the room feel double its size!'
    }
  ]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;
    setComments([
      ...comments,
      {
        id: 'c' + Date.now(),
        name: commentName,
        date: 'Just now',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
        text: commentText
      }
    ]);
    setCommentName('');
    setCommentEmail('');
    setCommentText('');
    showToast('Your comment has been posted!', 'success');
  };

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        title={blog.title}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/blog' },
          { label: blog.category }
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Article Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4 text-xs font-semibold text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-900">
              <User className="w-4 h-4 text-[#E5A93C]" /> By {blog.author.name}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#163A2B]" /> {blog.date}
            </span>
            <span>•</span>
            <span className="bg-[#FAF9F5] px-2.5 py-1 rounded-md border border-gray-200 text-[#163A2B] font-bold">
              {blog.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-gray-400" />
            <span>Share:</span>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B]">𝕏</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B]">f</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#163A2B]">P</a>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-3xl overflow-hidden shadow-md aspect-16/9 bg-gray-100">
          <SafeImage src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Full Article Content */}
        <div className="prose prose-stone max-w-none text-gray-700 space-y-6 text-sm sm:text-base leading-relaxed">
          <p className="text-lg sm:text-xl font-medium text-gray-900 leading-relaxed italic border-l-4 border-[#163A2B] pl-4">
            "{blog.summary}"
          </p>

          <p>
            When entering a contemporary home, thoughtful interior design isn't merely about visual symmetry—it is about orchestrating human flow, natural tactile temperature, and acoustic softness. Furniture anchors these spatial experiences, transforming stark drywall chambers into restorative personal sanctuaries.
          </p>

          <h3 className="text-2xl font-extrabold text-[#163A2B] pt-4">
            1. The Foundation of Organic Geometry
          </h3>
          <p>
            Organic Scandinavian and Japandi movements emphasize low visual centers of gravity. By choosing seating with tapered timber legs that allow light to travel underneath, the room breathes. Solid European oak and warm walnut create grounding anchors without overpowering ambient daylight.
          </p>

          <div className="bg-[#FAF9F5] p-6 rounded-2xl border border-[#EAEAE5] space-y-2">
            <h4 className="font-bold text-gray-900 text-sm">Key Artisan Principles:</h4>
            <ul className="text-xs sm:text-sm text-gray-600 space-y-1.5 list-disc list-inside">
              <li>Always leave 36 inches of walking clearance between coffee tables and sofas.</li>
              <li>Layer textiles: Pair bouclé armchairs with hand-spun raw wool throws.</li>
              <li>Utilize warm 2700K indirect lighting to accentuate wood grains in evening hours.</li>
            </ul>
          </div>

          <h3 className="text-2xl font-extrabold text-[#163A2B] pt-4">
            2. Enduring Durability Over Ephemeral Trends
          </h3>
          <p>
            Fast-furniture has conditioned many to accept disposable sawdust composites. However, choosing kiln-dried solid timber and mortise-and-tenon craftsmanship ensures your pieces can be sanded, re-oiled, and passed down through generations.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-gray-200">
          <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Tags:
          </span>
          {blog.tags.map((tag) => (
            <span key={tag} className="text-xs font-semibold bg-[#FAF9F5] border border-gray-200 px-3 py-1 rounded-full text-gray-700">
              #{tag}
            </span>
          ))}
        </div>

        {/* Comments Section */}
        <div className="space-y-8 pt-8 border-t border-gray-200">
          <h3 className="text-2xl font-extrabold text-[#163A2B]">
            Responses & Discussion ({comments.length})
          </h3>

          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="bg-white p-6 rounded-2xl border border-[#EAEAE5] shadow-xs space-y-2">
                <div className="flex items-center gap-3">
                  <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                  <div>
                    <h5 className="font-bold text-sm text-gray-900">{c.name}</h5>
                    <span className="text-[11px] text-gray-400">{c.date}</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 pl-13">{c.text}</p>
              </div>
            ))}
          </div>

          {/* Leave a comment form */}
          <form onSubmit={handleAddComment} className="bg-[#FAF9F5] p-6 sm:p-8 rounded-3xl border border-[#EAEAE5] space-y-4">
            <h4 className="font-extrabold text-base text-gray-900">Leave a Reply</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={commentName}
                onChange={(e) => setCommentName(e.target.value)}
                placeholder="Your Name *"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
              />
              <input
                type="email"
                value={commentEmail}
                onChange={(e) => setCommentEmail(e.target.value)}
                placeholder="Your Email *"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
              />
            </div>
            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Join the design conversation..."
              required
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#163A2B]"
            />
            <button
              type="submit"
              className="bg-[#163A2B] hover:bg-[#102B20] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-sm transition-transform hover:scale-105"
            >
              Post Comment
            </button>
          </form>
        </div>

      </div>

      <FeatureBenefits />
    </div>
  );
};
