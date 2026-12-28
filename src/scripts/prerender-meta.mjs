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

const pages = [
  {
    outFile: 'features.html',
    url: 'https://edujunction.co.in/features',
    title: 'Platform Features | Online Exam Evaluation & Analytics - EduJunction',
    description:
      'Explore EduJunction features: automated step-by-step evaluation, diagnostic weak-spot analysis, adaptive learning paths, and parent performance reports.',
    h1: 'Every Tool You Need to Master Your Syllabus',
    robots: 'index, follow',
  },
  {
    outFile: 'pricing.html',
    url: 'https://edujunction.co.in/pricing',
    title: 'EduJunction Pricing – Free & Model Paper Plans',
    description:
      "Compare EduJunction's Free Starter tier and ₹300 per-paper 2027 Model Question Paper options for CBSE, ICSE and ISC students. Start free today.",
    h1: 'Plans & Pricing',
    robots: 'index, follow',
  },
  {
    outFile: 'quick-test.html',
    url: 'https://edujunction.co.in/quick-test',
    title: 'Free 5-Min Diagnostic Mock Test – No Login | EduJunction',
    description:
      'Take a free 5-minute diagnostic practice test online without login or credit card. Get instant score, weakness analysis, and PDF report.',
    h1: 'Take a Free Quick Test',
    robots: 'index, follow',
  },
  {
    outFile: 'free-mock-papers-2027.html',
    url: 'https://edujunction.co.in/free-mock-papers-2027',
    title: 'Free Board Mock Papers 2027 – CBSE, ICSE & ISC | EduJunction',
    description:
      'Practise free 2027 board mock tests and sample questions for CBSE, ICSE and ISC on EduJunction with instant evaluation.',
    h1: 'Free Board Mock Papers 2027',
    robots: 'index, follow',
  },
  {
    outFile: 'model-papers-2027.html',
    url: 'https://edujunction.co.in/model-papers-2027',
    title: '2027 Model Question Papers – CBSE, ICSE & ISC | EduJunction',
    description:
      'Board-aligned 2027 model question papers for CBSE, ICSE and ISC with step-by-step rubric grading and printable PDF answer reports.',
    h1: '2027 Board Model Question Papers',
    robots: 'index, follow',
  },
  {
    outFile: 'for-everyone.html',
    url: 'https://edujunction.co.in/for-everyone',
    title: 'EduJunction for Students, Parents & Teachers',
    description:
      'See how EduJunction helps students practise smarter, gives parents clear diagnostic reports, and supports teachers with exam analytics.',
    h1: 'Built for Students, Parents and Teachers',
    robots: 'index, follow',
  },
  {
    outFile: 'blog.html',
    url: 'https://edujunction.co.in/blog',
    title: 'EdTech & Board Exam Insights – EduJunction Blog',
    description:
      'Study guides, exam strategies, and board pattern insights for CBSE, ICSE, and ISC students and parents.',
    h1: 'Blogs & Stories',
    robots: 'index, follow',
  },
  {
    outFile: 'about.html',
    url: 'https://edujunction.co.in/about',
    title: 'About EduJunction – Online Board Exam Prep Platform',
    description:
      'Learn about EduJunction’s mission to help CBSE, ICSE, and ISC students identify weak topics and prepare effectively with diagnostic mock tests.',
    h1: 'About EduJunction',
    robots: 'index, follow',
  },
  {
    outFile: 'contact.html',
    url: 'https://edujunction.co.in/contact',
    title: 'Contact EduJunction – Support & Inquiries',
    description:
      'Get in touch with the EduJunction team at support@edujunction.co.in for student, parent, or school support.',
    h1: 'Contact Us',
    robots: 'index, follow',
  },
  {
    outFile: 'privacy.html',
    url: 'https://edujunction.co.in/privacy',
    title: 'Privacy Policy – EduJunction',
    description:
      'Read the EduJunction Privacy Policy explaining how we collect, use, and protect student and parent information.',
    h1: 'Privacy Policy',
    robots: 'index, follow',
  },
  {
    outFile: 'terms.html',
    url: 'https://edujunction.co.in/terms',
    title: 'Terms of Service – EduJunction',
    description:
      'Read the Terms of Service governing the use of EduJunction’s mock tests, model question papers, and learning tools.',
    h1: 'Terms of Service',
    robots: 'index, follow',
  },
  {
    outFile: 'disclaimer.html',
    url: 'https://edujunction.co.in/disclaimer',
    title: 'Disclaimer – EduJunction',
    description:
      'Read the EduJunction platform disclaimer regarding automated diagnostic evaluations and educational study aids.',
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
    robots: 'noindex, nofollow',
  },
];

for (const post of blogs) {
  if (!post?.slug) continue;
  pages.push({
    outFile: path.join('blog', `${post.slug}.html`),
    url: `https://edujunction.co.in/blog/${post.slug}`,
    title: `${post.title} – EduJunction Blog`,
    description: post.summary || post.excerpt || 'Board exam preparation guide from EduJunction.',
    h1: post.title,
    robots: 'index, follow',
    ogType: 'article',
    ogImage: post.image || 'https://edujunction.co.in/og-banner.png',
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
  html = html.replace(
    /(<h1[^>]*>)[\s\S]*?(<\/h1>)/,
    `$1\n      ${h1}\n    $2`
  );

  const outPath = path.join(distDir, page.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Prerendered ${page.outFile} -> ${page.url}`);
}
