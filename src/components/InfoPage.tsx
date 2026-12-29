import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicHeader } from './common/PublicHeader';
import { PublicFooter } from './common/PublicFooter';
import {
  ArrowLeft,
  Info,
  BookOpen,
  Mail,
  Sparkles,
  Target,
  Eye,
  Zap,
  Users,
  BarChart3,
  Globe,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Building
} from 'lucide-react';
import { SEO } from './common/SEO';

interface InfoPageProps {
  type: 'about' | 'blog' | 'contact';
}

export const InfoPage: React.FC<InfoPageProps> = ({ type }) => {
  const navigate = useNavigate();

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [type]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const content = {
    about: {
      title: 'About Us - EduJunction',
      subtitle: 'Building the future of personalized learning.',
      icon: Info,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      badge: 'Company Info',
      metaDesc: 'EduJunction was founded to make high-quality, personalized education accessible to every student with adaptive learning engines and holistic ecosystems.',
    },
    blog: {
      title: 'Our Blog',
      subtitle: 'Insights, pedagogy, and updates from the EduJunction team.',
      icon: BookOpen,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      badge: 'Publications',
      metaDesc: 'Welcome to our blog. Here we share the latest trends in ed-tech, deep dives into learning methodologies, and tips for parents and teachers.',
      text: 'Welcome to our blog. Here we share the latest trends in ed-tech, deep dives into learning methodologies, and tips for parents and teachers to maximize student engagement. Visit our Blog Hub for active articles.'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'We would love to hear from you.',
      icon: Mail,
      color: 'text-pink-600',
      bg: 'bg-pink-50',
      badge: 'Help & Support',
      metaDesc: 'Reach out to the EduJunction team for school integration, parent questions, or student support at support@edujunction.co.in.',
      text: 'Whether you are a school looking to integrate our platform, a parent with a question, or a student needing help, our team is here for you. Reach out to us at support@edujunction.co.in or call our toll-free support line. We aim to respond to all inquiries within 24 hours.'
    },
  };

  const current = content[type];
  const Icon = current.icon;

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans text-stone-900 relative overflow-hidden">
      <SEO
        title={`${current.title}`}
        description={current.metaDesc}
        canonicalUrl={`https://edujunction.co.in/${type}`}
        breadcrumbs={[
          { name: 'Home', url: 'https://edujunction.co.in/' },
          { name: type === 'about' ? 'About Us' : 'Contact Us', url: `https://edujunction.co.in/${type}` },
        ]}
      />

      {/* Ambient Gradient Background Glows */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-yellow-300/25 via-amber-200/20 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-gradient-to-tr from-orange-200/20 via-yellow-100/30 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-t from-amber-100/20 to-transparent rounded-full blur-3xl -z-10" />

      {/* Header */}
      <PublicHeader />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 z-10">
        {/* Back Link */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 hover:text-stone-900 transition-colors uppercase tracking-wider group cursor-pointer bg-transparent border-0 p-0"
          >
            <ArrowLeft className="w-4 h-4 text-stone-700 group-hover:text-stone-900 group-hover:-translate-x-1 transition-all" />
            Back
          </button>
        </div>

        {/* ── ABOUT US SPECIALIZED RICH LAYOUT ── */}
        {type === 'about' ? (
          <div className="space-y-12">
            {/* Hero Header */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-200/80 text-amber-800 text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Company Info</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 leading-tight">
                About Us - Edu<span className="text-yellow-500">Junction</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-stone-600">
                Building the future of personalized learning.
              </p>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed text-justify [text-align-last:left]">
                <strong className="text-stone-900 font-semibold">Edu<span className="text-yellow-500">Junction</span></strong> was founded with a simple mission: to make high-quality, personalized education accessible to every student. We believe that every child learns differently, and our adaptive learning engine adapts to those unique needs. By bridging the gap between students, teachers, and parents, we are creating a holistic ecosystem where learning never stops.
              </p>
            </div>

            {/* Our Story Section */}
            <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-50/60 via-white to-orange-50/40 border border-amber-200/70 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-md shadow-amber-500/20">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="text-2xl font-bold text-stone-900 tracking-tight">What is EduJunction?</h2>
              </div>
              <p className="text-stone-700 leading-relaxed text-base sm:text-lg text-justify [text-align-last:left]">
                Edu<span className="text-yellow-500 font-semibold">Junction</span> is an online educational platform that helps CBSE, ICSE, and ISC students prepare for school examinations through diagnostic mock tests, board-aligned model question papers, AI-assisted evaluation, and student performance insights. We set out to replace &ldquo;one-size-fits-all&rdquo; preparation with structured practice that highlights weak topics early and keeps parents informed.
              </p>
              <div className="mt-5 grid sm:grid-cols-2 gap-4 text-xs sm:text-sm text-stone-600">
                <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60">
                  <h3 className="font-bold text-stone-900 mb-1">How Tests &amp; Evaluation Work</h3>
                  <p className="leading-relaxed">
                    Questions are structured around board syllabus blueprints. Automated evaluation provides fast rubric-based feedback as a study aid, though it has natural limitations and complements—rather than replaces—teacher guidance.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/80 border border-amber-200/60">
                  <h3 className="font-bold text-stone-900 mb-1">Student Privacy &amp; Access</h3>
                  <p className="leading-relaxed">
                    Student reports, child PINs, and parent dashboards are protected behind authentication and are never exposed to public search indexes.
                  </p>
                </div>
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Mission Card */}
              <div className="p-7 rounded-3xl bg-white border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl group-hover:bg-amber-400/20 transition-all" />
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-5 font-bold">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-stone-900 mb-3 tracking-tight">Our Mission</h3>
                <p className="text-stone-600 leading-relaxed text-sm sm:text-base text-justify [text-align-last:left]">
                  To democratize access to personalized, high-quality education — empowering students to learn at their own pace, teachers to teach smarter, and parents to stay meaningfully involved in their child&apos;s academic journey.
                </p>
              </div>

              {/* Vision Card */}
              <div className="p-7 rounded-3xl bg-white border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/10 rounded-full blur-2xl group-hover:bg-orange-400/20 transition-all" />
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center mb-5 font-bold">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-stone-900 mb-3 tracking-tight">Our Vision</h3>
                <p className="text-stone-600 leading-relaxed text-sm sm:text-base text-justify [text-align-last:left]">
                  A world where every student has access to a learning experience tailored to their individual needs — one where curiosity is nurtured, gaps are identified early, and no learner is left behind.
                </p>
              </div>
            </div>

            {/* What Drives Us Grid */}
            <div className="space-y-6">
              <div className="text-center sm:text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 uppercase tracking-wider">
                  <Zap className="w-3.5 h-3.5" />
                  Core Principles
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
                  What Drives Us
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Pillar 1 */}
                <div className="p-6 rounded-2xl bg-white/90 border border-stone-200/80 shadow-xs hover:border-amber-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3.5">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-stone-900 mb-2">Adaptive Learning</h4>
                  <p className="text-sm text-stone-600 leading-relaxed text-justify [text-align-last:left]">
                    Our engine continuously adjusts content difficulty and pacing based on real-time performance, ensuring every student stays challenged but never overwhelmed.
                  </p>
                </div>

                {/* Pillar 2 */}
                <div className="p-6 rounded-2xl bg-white/90 border border-stone-200/80 shadow-xs hover:border-blue-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3.5">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-stone-900 mb-2">Holistic Ecosystem</h4>
                  <p className="text-sm text-stone-600 leading-relaxed text-justify [text-align-last:left]">
                    We connect students, educators, and parents on one platform, fostering collaboration and transparency in the learning process.
                  </p>
                </div>

                {/* Pillar 3 */}
                <div className="p-6 rounded-2xl bg-white/90 border border-stone-200/80 shadow-xs hover:border-emerald-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3.5">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-stone-900 mb-2">Data-Driven Insights</h4>
                  <p className="text-sm text-stone-600 leading-relaxed text-justify [text-align-last:left]">
                    Diagnostic assessments and progress tracking give students and teachers clear, actionable insights into strengths and growth areas.
                  </p>
                </div>

                {/* Pillar 4 */}
                <div className="p-6 rounded-2xl bg-white/90 border border-stone-200/80 shadow-xs hover:border-purple-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3.5">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-stone-900 mb-2">Accessibility First</h4>
                  <p className="text-sm text-stone-600 leading-relaxed text-justify [text-align-last:left]">
                    We&apos;re committed to making quality education tools available to learners across diverse backgrounds and learning environments.
                  </p>
                </div>
              </div>
            </div>

            {/* Join Us on This Journey (Call to Action Card) */}
            <div className="relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-amber-50 via-white to-orange-50/70 border border-amber-200 shadow-sm overflow-hidden">
              <div className="absolute -right-16 -top-16 w-64 h-64 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Get Started Today</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900">
                  Join Us on This Journey
                </h3>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed text-justify [text-align-last:left]">
                  Whether you&apos;re a student aiming to reach your full potential, a teacher looking for smarter tools, or a parent wanting to stay engaged in your child&apos;s education - <strong className="text-stone-900 font-semibold">Edu<span className="text-yellow-500">Junction</span></strong> is built for you.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    to="/?auth=register"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-stone-950 font-bold text-sm shadow-xs hover:from-yellow-400 hover:to-amber-400 transition-all hover:scale-102"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-stone-50 text-stone-800 font-semibold text-sm border border-stone-200 shadow-2xs hover:border-amber-300 transition-colors"
                  >
                    <span>Contact Team</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : type === 'contact' ? (
          /* ── CONTACT US SPECIALIZED RICH LAYOUT ── */
          <div className="w-full space-y-10">
            {/* Header Title & Intro */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-100/80 border border-pink-200/80 text-pink-800 text-xs font-bold shadow-xs">
                <Mail className="w-3.5 h-3.5 text-pink-600" />
                <span>Help & Support</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 leading-tight">
                Contact Us - <span className="bg-gradient-to-r from-yellow-600 via-amber-600 to-orange-600 bg-clip-text text-transparent">EduJunction</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-stone-600">
                We would love to hear from you.
              </p>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed text-justify [text-align-last:left]">
                Whether you are a school looking to integrate our platform, a parent with a question, or a student needing help, our team is here for you. Reach out to us at <a href="https://mail.google.com/mail/u/0/?fs=1&to=support@edujunction.co.in&tf=cm" target="_blank" rel="noreferrer" className="text-amber-600 font-semibold hover:underline">support@edujunction.co.in</a> or explore our direct contact channels below. We aim to respond to all inquiries within 24 hours.
              </p>
            </div>

            {/* Contact Channels Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Channel 1: General & Parent Support */}
              <div className="p-7 rounded-3xl bg-white border border-stone-200/80 shadow-xs hover:border-amber-300 transition-all flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold shadow-xs">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-stone-900 mb-1.5 tracking-tight">Direct Support &amp; Inquiries</h2>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed text-justify [text-align-last:left]">
                      For technical assistance, parent inquiries, subscription queries, or feedback, our support team is available every business day.
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-stone-100 flex flex-wrap gap-3 items-center">
                  <a
                    href="https://mail.google.com/mail/u/0/?fs=1&to=support@edujunction.co.in&tf=cm"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-500 text-stone-950 font-bold text-sm shadow-xs hover:from-yellow-400 hover:to-amber-400 transition-all cursor-pointer hover:scale-102"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Gmail</span>
                  </a>
                  <a
                    href="https://mail.google.com/mail/u/0/?fs=1&to=support@edujunction.co.in&tf=cm"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition-colors border border-stone-200/80 cursor-pointer"
                  >
                    <span>support@edujunction.co.in</span>
                  </a>
                </div>
              </div>

              {/* Channel 2: Institutional & School Partnerships */}
              <div className="p-7 rounded-3xl bg-white border border-stone-200/80 shadow-xs hover:border-orange-300 transition-all flex flex-col justify-between group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold shadow-xs">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-stone-900 mb-1.5 tracking-tight">School &amp; Institutional Onboarding</h2>
                    <p className="text-stone-600 text-sm sm:text-base leading-relaxed text-justify [text-align-last:left]">
                      Looking to bring EduJunction&apos;s adaptive learning tests and diagnostic reports into your classroom or institution? Let&apos;s discuss custom integrations.
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-stone-100 flex flex-wrap gap-3 items-center">
                  <a
                    href="https://mail.google.com/mail/u/0/?fs=1&to=support@edujunction.co.in&su=School+Partnership+Inquiry&tf=cm"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-xs transition-all cursor-pointer hover:scale-102"
                  >
                    <Building className="w-4 h-4 text-yellow-400" />
                    <span>Partner with Us</span>
                  </a>
                  <a
                    href="https://edujunction.co.in"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition-colors border border-stone-200/80"
                  >
                    <Globe className="w-4 h-4 text-amber-500" />
                    <span>edujunction.co.in</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Response Time & Guarantees Banner */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50 border border-amber-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <h3 className="text-lg sm:text-xl font-bold text-stone-900">
                  Every inquiry receives dedicated human review within 24 hours.
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed text-justify [text-align-last:left]">
                  Whether it is troubleshooting an exam session, password reset assistance, or syllabus feedback, our support specialists ensure you are never kept waiting.
                </p>
              </div>

              <div className="flex-shrink-0">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-stone-50 text-stone-900 font-bold text-sm border border-stone-200 shadow-2xs hover:border-amber-300 transition-colors"
                >
                  <span>Learn About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* ── GENERIC LAYOUT FOR BLOG ── */
          <div className="w-full space-y-8">
            <div className="space-y-4">
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full ${current.bg} ${current.color} text-xs font-bold shadow-xs`}>
                <Icon className="w-3.5 h-3.5" />
                <span>{current.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-stone-900 leading-tight">
                {current.title}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-stone-600">{current.subtitle}</p>
            </div>

            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-stone-200/80 shadow-sm leading-relaxed text-stone-700 space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-justify [text-align-last:left]">{current.text}</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <PublicFooter />
    </div>
  );
};
