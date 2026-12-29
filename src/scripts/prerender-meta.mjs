import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');
const blogsPath = path.resolve(process.cwd(), 'src', 'data', 'blogs.json');
const blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));

const escapeHtml = (str) =>
  String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const sharedNavHtml = `
  <nav aria-label="Primary Navigation">
    <a href="https://edujunction.co.in/">Home</a>
    <a href="https://edujunction.co.in/features">Features</a>
    <a href="https://edujunction.co.in/pricing">Pricing</a>
    <a href="https://edujunction.co.in/quick-test">Quick Test</a>
    <a href="https://edujunction.co.in/free-mock-papers-2027">Free Mock Papers 2027</a>
    <a href="https://edujunction.co.in/model-papers-2027">Model Papers 2027</a>
    <a href="https://edujunction.co.in/for-everyone">For Everyone</a>
    <a href="https://edujunction.co.in/blog">Blog</a>
    <a href="https://edujunction.co.in/about">About Us</a>
    <a href="https://edujunction.co.in/contact">Contact Us</a>
  </nav>`;

const landingFaqs = [
  {
    q: 'How does the personalized learning Path work?',
    a: 'The platform studies assessment performance, finds strong and weak topics, and recommends the next lesson, practice set or challenge. The Path changes as the student improves.',
  },
  {
    q: 'What happens after a student makes mistakes?',
    a: 'The system identifies the topic or mistake pattern and recommends focused learning resources, practice questions and, when appropriate, another mini-test.',
  },
  {
    q: 'What do advanced students receive?',
    a: 'Students who consistently perform well can move to harder questions, HOTS (Higher Order Thinking Skills) practice, challenge quizzes and advanced mock exams instead of repeating basic content.',
  },
  {
    q: 'Can parents and teachers see progress?',
    a: 'Yes. Authorized parents and teachers can view relevant progress, reports, strengths and improvement areas, and communicate securely about the learning journey.',
  },
  {
    q: 'Is learning only about tests?',
    a: 'No. The platform combines assessment, personalized learning, practice, rewards, simple educational games and short fun moments to keep children engaged.',
  },
  {
    q: 'What is the difference between a sample paper and an online mock test?',
    a: 'A sample paper is typically a static question set for self-practice, whereas an online mock test simulates exam timing, tracks per-question speed, evaluates answers automatically, and generates topic-level diagnostic feedback.',
  },
  {
    q: 'Which boards and pricing options are available on EduJunction?',
    a: 'EduJunction supports CBSE, ICSE, and ISC students with free quick diagnostic tests and free starter mock tests, alongside full-length 2027 model question papers available at ₹300 per paper.',
  },
];

const pricingFaqs = [
  {
    q: 'Can I try EduJunction for free before paying anything?',
    a: 'Yes, absolutely! You can start immediately with our Free Starter tier which includes 2 full 5-minute quick diagnostic tests with instant AI grading. No credit card, payment details, or lengthy forms are required.',
  },
  {
    q: 'Are the questions aligned with the latest 2025–2026 board exam pattern?',
    a: 'Yes, 100%. All questions are strictly mapped to the latest CBSE, ICSE, and ISC council blueprints. This includes Section A (MCQs & Assertion-Reasoning), Section B (Short Answers), Section C, Section D (Long Answers), and Section E (Competency-based Case Studies).',
  },
  {
    q: 'Can I download the question papers to practice offline on paper?',
    a: 'Yes! All purchased model papers and subject packs come with one-click downloadable offline PDF question papers and complete step-by-step answer keys, formatted perfectly for standard A4 printing.',
  },
  {
    q: 'How does the instant AI step evaluation work for subjective questions?',
    a: 'Unlike generic test sites that only check multiple-choice answers, EduJunction uses step-marking rubrics formulated from official board evaluator guidelines. It breaks down numerical formulas, derivations, and explanations to award appropriate partial credit and highlight mistakes.',
  },
  {
    q: 'Can parents monitor test scores and schedules?',
    a: 'Yes! When you register a parent account or link a child sub-account, parents receive real-time test completion summaries, can schedule weekend mock exams, and download comprehensive shareable dossiers.',
  },
  {
    q: 'What payment methods are supported?',
    a: 'We use Razorpay 256-bit encrypted checkout supporting all popular Indian payment options: UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards (Visa, Mastercard, RuPay), and NetBanking across 50+ banks.',
  },
];

const renderFaqSection = (faqs) =>
  `<section><h2>Frequently Asked Questions</h2>${faqs
    .map((f) => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`)
    .join('')}</section>`;

const makeFaqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

const makeBreadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

const pages = [
  {
    outFile: 'index.html',
    url: 'https://edujunction.co.in/',
    title: 'EduJunction – Free CBSE & ICSE Mock Tests, Class 9–12',
    description:
      'Practise chapter-wise CBSE, ICSE and ISC mock tests online for Class 9–12. Instant results, detailed solutions and progress reports. Start free.',
    h1: 'Online Mock Tests for CBSE, ICSE & ISC – Class 9 to 12',
    robots: 'index, follow',
    jsonLd: makeFaqSchema(landingFaqs),
    bodyHtml: `
      <p>EduJunction is an online educational platform that helps CBSE, ICSE, and ISC students prepare for school examinations through free quick diagnostic tests, chapter-wise mock tests, 2027 model question papers, AI-assisted evaluation, and parent performance reports.</p>
      <section>
        <h2>How EduJunction Helps Students Prepare</h2>
        <p>Students follow a 4-step cycle: Assess with diagnostic tests, Analyze weak topics, Learn with targeted practice, and Improve scores with adaptive challenges.</p>
      </section>
      ${renderFaqSection(landingFaqs)}
    `,
  },
  {
    outFile: 'features.html',
    url: 'https://edujunction.co.in/features',
    title: 'Platform Features | Online Exam Evaluation & Analytics - EduJunction',
    description:
      'Explore EduJunction features: automated step-by-step evaluation, diagnostic weak-spot analysis, adaptive learning paths, and parent performance reports.',
    h1: 'Every Tool You Need to Master Your Syllabus',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Features', url: 'https://edujunction.co.in/features' },
    ],
    bodyHtml: `
      <section>
        <h2>How does AI-assisted evaluation work on EduJunction?</h2>
        <p>EduJunction evaluates student responses against curriculum-aligned marking rubrics. Objective questions are checked immediately, and subjective steps are reviewed for formulas, key concepts, and explanation structure. Automated evaluation is a fast diagnostic study aid and complements teacher or parent review.</p>
      </section>
      <section>
        <h2>How can students identify weak topics before board exams?</h2>
        <p>Every completed mock test or quick assessment records chapter-level accuracy and time spent per question, organizing results into a topic-level breakdown so students and parents can focus revision on weak areas.</p>
      </section>
    `,
  },
  {
    outFile: 'pricing.html',
    url: 'https://edujunction.co.in/pricing',
    title: 'EduJunction Pricing – Free & Premium Mock Test Plans',
    description:
      "Compare EduJunction's free starter and ₹300 per-paper options for CBSE, ICSE and ISC mock tests and model question papers. Start free today.",
    h1: 'Plans & Pricing',
    robots: 'index, follow',
    jsonLd: makeFaqSchema(pricingFaqs),
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Pricing', url: 'https://edujunction.co.in/pricing' },
    ],
    bodyHtml: `
      <section>
        <h2>Free Starter Tier (₹0)</h2>
        <p>Includes 2 free 5-minute quick diagnostic practice tests, instant score and weak-spot analysis, and downloadable assessment summary reports without login or credit card.</p>
        <h2>Full Model Question Paper 2027 (₹300 per paper)</h2>
        <p>Board-aligned full-length model question paper with step-by-step rubric grading and printable offline PDF answer paper via Razorpay checkout.</p>
      </section>
      ${renderFaqSection(pricingFaqs)}
    `,
  },
  {
    outFile: 'quick-test.html',
    url: 'https://edujunction.co.in/quick-test',
    title: 'Try a Free CBSE/ICSE Mock Test – No Sign-Up | EduJunction',
    description:
      'Take a free demo mock test now – no sign-up needed. See real board-pattern questions, timer, instant score and step-by-step solutions.',
    h1: 'Take a Free Quick Test',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Quick Test', url: 'https://edujunction.co.in/quick-test' },
    ],
    bodyHtml: `
      <section>
        <h2>What is an online diagnostic quick test?</h2>
        <p>An online diagnostic quick test is a short, timed practice assessment designed to check concept clarity across a subject without requiring lengthy setup or registration.</p>
      </section>
      <section>
        <h2>How does the EduJunction Quick Test work?</h2>
        <p>Select your board (CBSE, ICSE, or ISC), class, and subject, then answer the timed questions directly in your browser. No login or payment details are required to start.</p>
      </section>
      <section>
        <h2>What do students receive after submission?</h2>
        <p>Upon submission, students immediately see their score, question-by-question solutions, topic accuracy breakdown, and an option to review or download their assessment summary.</p>
      </section>
    `,
  },
  {
    outFile: 'free-mock-papers-2027.html',
    url: 'https://edujunction.co.in/free-mock-papers-2027',
    title: 'Free CBSE, ICSE & ISC Mock Papers 2027 | Online Practice - EduJunction',
    description:
      'Attempt free 10-mark diagnostic mock tests & 2027 sample papers for CBSE, ICSE, and ISC Classes 5–10. Instant AI evaluation and weak-topic insights.',
    h1: 'Free Board Mock Papers 2027',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Free Mock Papers 2027', url: 'https://edujunction.co.in/free-mock-papers-2027' },
    ],
    bodyHtml: `
      <section>
        <h2>Free 2027 Diagnostic Mock Tests for CBSE, ICSE & ISC</h2>
        <p>Practice free 10-mark diagnostic mock tests aligned to CBSE, ICSE, and ISC syllabi to evaluate concept clarity, time management, and weak topics before full-length exams.</p>
      </section>
    `,
  },
  {
    outFile: 'model-papers-2027.html',
    url: 'https://edujunction.co.in/model-papers-2027',
    title: '2027 Board Model Question Papers (150-Min Full Exam) - EduJunction',
    description:
      'Simulate real 2027 CBSE, ICSE & ISC Class 9 & 10 board exams with full-length 150-minute model question papers, marking schemes, and AI grading.',
    h1: '2027 Board Model Question Papers',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Model Papers 2027', url: 'https://edujunction.co.in/model-papers-2027' },
    ],
    bodyHtml: `
      <section>
        <h2>Full-Length 2027 Board Exam Simulation</h2>
        <p>Simulate real CBSE, ICSE, and ISC board examinations with full-length model question papers, official-style marking schemes, printable PDFs, and step-by-step rubric evaluation at ₹300 per paper.</p>
      </section>
    `,
  },
  {
    outFile: 'for-everyone.html',
    url: 'https://edujunction.co.in/for-everyone',
    title: 'EduJunction for Students, Parents & Schools | Adaptive Exam Prep',
    description:
      'Discover how EduJunction empowers students with gamified practice, parents with real-time PDF reports, and teachers with diagnostic analytics.',
    h1: 'Built for Students, Parents and Teachers',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'For Everyone', url: 'https://edujunction.co.in/for-everyone' },
    ],
    bodyHtml: `
      <section>
        <h2>For Students</h2>
        <p>Personalized learning paths, timed mock tests, points, badges, and interactive practice.</p>
        <h2>For Parents</h2>
        <p>Real-time progress reports, strength and weakness insights, and exam scheduling tools.</p>
      </section>
    `,
  },
  {
    outFile: 'blog.html',
    url: 'https://edujunction.co.in/blog',
    title: 'EdTech & Board Exam Insights – EduJunction Blog',
    description:
      'Latest insights, study tips, exam strategies, and educational updates for CBSE, ICSE, and ISC students.',
    h1: 'Blogs & Stories',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Blog', url: 'https://edujunction.co.in/blog' },
    ],
    bodyHtml: `
      <section>
        <h2>Board Exam Preparation Guides & Articles</h2>
        <ul>
          ${blogs
            .filter((b) => b?.slug)
            .map((b) => `<li><a href="https://edujunction.co.in/blog/${escapeHtml(b.slug)}">${escapeHtml(b.title)}</a></li>`)
            .join('')}
        </ul>
      </section>
    `,
  },
  {
    outFile: 'about.html',
    url: 'https://edujunction.co.in/about',
    title: 'About Us - EduJunction',
    description:
      'EduJunction was founded to make high-quality, personalized education accessible to every student with adaptive learning engines and holistic ecosystems.',
    h1: 'About EduJunction',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'About Us', url: 'https://edujunction.co.in/about' },
    ],
    bodyHtml: `
      <section>
        <h2>What is EduJunction?</h2>
        <p>EduJunction is an online educational platform that helps CBSE, ICSE, and ISC students prepare for school examinations through diagnostic mock tests, board-aligned model question papers, AI-assisted evaluation, and student performance insights.</p>
        <h3>How Tests & Evaluation Work</h3>
        <p>Questions are structured around board syllabus blueprints. Automated evaluation provides fast rubric-based feedback as a study aid, though it has natural limitations and complements teacher guidance.</p>
        <h3>Student Privacy & Access</h3>
        <p>Student reports, child PINs, and parent dashboards are protected behind authentication and are never exposed to public search indexes.</p>
      </section>
    `,
  },
  {
    outFile: 'contact.html',
    url: 'https://edujunction.co.in/contact',
    title: 'Contact Us',
    description:
      'Reach out to the EduJunction team for school integration, parent questions, or student support at support@edujunction.co.in.',
    h1: 'Contact Us',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', url: 'https://edujunction.co.in/' },
      { name: 'Contact Us', url: 'https://edujunction.co.in/contact' },
    ],
    bodyHtml: `
      <section>
        <h2>Direct Support & Inquiries</h2>
        <p>For student support, parent inquiries, or school onboarding, contact support@edujunction.co.in.</p>
      </section>
    `,
  },
  {
    outFile: 'privacy.html',
    url: 'https://edujunction.co.in/privacy',
    title: 'Privacy Policy – EduJunction',
    description:
      'At EduJunction, your privacy is important to us. Read our Privacy Policy explaining how we collect, use, and protect your information.',
    h1: 'Privacy Policy',
    robots: 'index, follow',
  },
  {
    outFile: 'terms.html',
    url: 'https://edujunction.co.in/terms',
    title: 'Terms of Service – EduJunction',
    description:
      'EduJunction Terms of Service. Read the conditions, academic integrity rules, and legal terms governing the use of our platform.',
    h1: 'Terms of Service',
    robots: 'index, follow',
  },
  {
    outFile: 'disclaimer.html',
    url: 'https://edujunction.co.in/disclaimer',
    title: 'Disclaimer – EduJunction',
    description:
      'EduJunction provides diagnostic educational assessments and learning tools. Read our platform disclaimer regarding automated evaluations and learning aids.',
    h1: 'Disclaimer',
    robots: 'index, follow',
  },
  {
    outFile: '404.html',
    url: 'https://edujunction.co.in/404',
    title: 'Page Not Found | EduJunction',
    description:
      'The page you are looking for does not exist or has been moved. Explore EduJunction free mock tests and model question papers.',
    h1: 'Page Not Found',
    robots: 'noindex, follow',
  },
];

for (const post of blogs) {
  if (!post?.slug) continue;
  const postUrl = `https://edujunction.co.in/blog/${post.slug}`;
  const articleDesc = post.summary || post.excerpt || 'Board exam preparation guide from EduJunction.';
  pages.push({
    outFile: path.join('blog', `${post.slug}.html`),
    url: postUrl,
    title: `${post.title} – EduJunction Blog`,
    description: articleDesc,
    h1: post.title,
    robots: 'index, follow',
    ogType: 'article',
    ogImage: post.image || 'https://edujunction.co.in/og-banner.png',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: post.title,
          description: articleDesc,
          image: post.image || 'https://edujunction.co.in/og-banner.png',
          mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
          author: { '@type': 'Organization', name: 'EduJunction' },
          publisher: {
            '@type': 'Organization',
            name: 'EduJunction',
            logo: { '@type': 'ImageObject', url: 'https://edujunction.co.in/favicon.svg' },
          },
          datePublished: post.date || '2026-11-23',
        },
        makeBreadcrumbSchema([
          { name: 'Home', url: 'https://edujunction.co.in/' },
          { name: 'Blog', url: 'https://edujunction.co.in/blog' },
          { name: post.title, url: postUrl },
        ]),
      ],
    },
    bodyHtml: `
      <article>
        <p>${escapeHtml(articleDesc)}</p>
        ${post.content ? `<div>${post.content}</div>` : ''}
      </article>
    `,
  });
}

for (const page of pages) {
  const t = escapeHtml(page.title);
  const d = escapeHtml(page.description);
  const h1 = escapeHtml(page.h1);
  const robots = escapeHtml(page.robots || 'index, follow');
  const ogType = escapeHtml(page.ogType || 'website');
  const ogImage = escapeHtml(page.ogImage || 'https://edujunction.co.in/og-banner.png');

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="title" content="${t}" />`
  );
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${d}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${robots}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${page.url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${page.url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${t}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${d}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${ogImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${page.url}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${t}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${d}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  // Inject page-specific JSON-LD into <head> without duplicating static organization schema
  let extraHeadScripts = '';
  if (page.jsonLd) {
    extraHeadScripts += `\n  <script id="seo-json-ld" type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>`;
  }
  if (page.breadcrumbs) {
    extraHeadScripts += `\n  <script id="seo-breadcrumb-json-ld" type="application/ld+json">${JSON.stringify(makeBreadcrumbSchema(page.breadcrumbs))}</script>`;
  }
  if (extraHeadScripts) {
    html = html.replace('</head>', `${extraHeadScripts}\n</head>`);
  }

  // Inject semantic visually-hidden <main> fallback inside <div id="root"> (replaced cleanly by React createRoot on mount)
  const semanticFallback = `<main style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;">
      <h1>${h1}</h1>
      ${page.bodyHtml || ''}
      ${sharedNavHtml}
    </main>`;

  html = html.replace(
    /<h1[^>]*>[\s\S]*?<\/h1>/,
    semanticFallback
  );

  const outPath = path.join(distDir, page.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Prerendered ${page.outFile} -> ${page.url}`);
}
