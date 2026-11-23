import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.tsx';
import './index.css';

// Lazy-load dedicated public and admin routes for high-speed initial bundle performance
const LegalPage = lazy(() => import('./components/LegalPage.tsx').then(m => ({ default: m.LegalPage })));
const InfoPage = lazy(() => import('./components/InfoPage.tsx').then(m => ({ default: m.InfoPage })));
const BlogPage = lazy(() => import('./components/BlogPage.tsx').then(m => ({ default: m.BlogPage })));
const ModelExamPage = lazy(() => import('./components/ModelExamPage.tsx').then(m => ({ default: m.ModelExamPage })));
const QuickTestPage = lazy(() => import('./components/QuickTestPage.tsx').then(m => ({ default: m.QuickTestPage })));
const FeaturesPage = lazy(() => import('./components/FeaturesPage.tsx').then(m => ({ default: m.FeaturesPage })));
const PricingPage = lazy(() => import('./components/PricingPage.tsx').then(m => ({ default: m.PricingPage })));
const NotFoundPage = lazy(() => import('./components/NotFoundPage.tsx').then(m => ({ default: m.NotFoundPage })));
const AdminLogin = lazy(() => import('./components/admin/AdminLogin.tsx'));

const RouteLoadingFallback = () => (
  <div className="min-h-screen bg-stone-50 flex items-center justify-center">
    <div className="w-9 h-9 border-3 border-yellow-400 border-t-transparent rounded-full animate-spin" />
  </div>
);

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={googleClientId}>
      <BrowserRouter>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {/* Admin Console & Management Routes */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/*" element={<AdminLogin />} />
            <Route path="/manage-blogs" element={<AdminLogin />} />
            <Route path="/add-blogs" element={<AdminLogin />} />
            <Route path="/edit-blog/:blogId" element={<AdminLogin />} />
            <Route path="/category" element={<AdminLogin />} />
            <Route path="/mock-tests" element={<AdminLogin />} />
            <Route path="/seo" element={<AdminLogin />} />

            {/* Dedicated Model Examination Full-Page Route */}
            <Route path="/model-exam/:subscriptionId" element={<ModelExamPage />} />

            {/* Dedicated Zero-Auth Free Demo Quick Test Route */}
            <Route path="/quick-test" element={<QuickTestPage />} />

            {/* Dedicated Public Features & Pricing Routes */}
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />

            {/* Public & Information Pages */}
            <Route path="/about" element={<InfoPage type="about" />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPage />} />
            <Route path="/contact" element={<InfoPage type="contact" />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
            <Route path="/404" element={<NotFoundPage />} />

            {/* App Root (Parent Portal, Student Portal, Exam Arena, Landing) */}
            <Route path="/*" element={<App />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>,
);

