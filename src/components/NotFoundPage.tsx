import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Search, BookOpen, Sparkles, HelpCircle } from 'lucide-react';
import { PublicHeader } from './common/PublicHeader';
import { PublicFooter } from './common/PublicFooter';
import { SEO } from './common/SEO';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col justify-between">
      <SEO
        title="Page Not Found | EduJunction"
        description="The page you are looking for does not exist or has been moved. Explore EduJunction free mock tests and model question papers."
        keywords="EduJunction, page not found"
        canonicalUrl="https://edujunction.co.in/404"
        robots="noindex, nofollow"
      />
      <PublicHeader />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-xl w-full text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-black mb-4 shadow-2xs">
            <HelpCircle className="w-4 h-4 text-amber-600" />
            <span>Page Not Found</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-stone-900 tracking-tight leading-tight mb-3">
            Lost Your Way in the Curriculum?
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-8">
            The page you requested might have been moved, renamed, or is temporarily unavailable. Don't worry, your learning doesn't stop here!
          </p>

          {/* Quick Action Navigation Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-2xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </button>
            <Link
              to="/"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-stone-950 font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm shadow-amber-400/20"
            >
              <Home className="w-4 h-4" />
              <span>Return to Homepage</span>
            </Link>
          </div>

          {/* Helpful Navigation Links */}
          <div className="pt-8 border-t border-stone-200/80">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-4">
              Explore Popular Resources
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold">
              <Link
                to="/quick-test"
                className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-50 hover:text-amber-800 border border-stone-200 transition-colors"
              >
                Free Quick Test
              </Link>
              <Link
                to="/pricing"
                className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-50 hover:text-amber-800 border border-stone-200 transition-colors"
              >
                2027 Model Question Papers
              </Link>
              <Link
                to="/features"
                className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-50 hover:text-amber-800 border border-stone-200 transition-colors"
              >
                Platform Features
              </Link>
              <Link
                to="/blog"
                className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-50 hover:text-amber-800 border border-stone-200 transition-colors"
              >
                EduJunction Journal
              </Link>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
};
