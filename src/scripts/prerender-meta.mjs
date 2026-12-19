import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const escapeHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const pages = [
  {
    outFile: 'pricing.html',
    url: 'https://edujunction.co.in/pricing',
    title: 'EduJunction Pricing – Free & Premium Mock Test Plans',
    description:
      "Compare EduJunction's free starter and ₹300 per-paper options for CBSE, ICSE and ISC mock tests and model question papers. Start free today.",
    h1: 'Plans & Pricing',
  },
  {
    outFile: 'quick-test.html',
    url: 'https://edujunction.co.in/quick-test',
    title: 'Try a Free CBSE/ICSE Mock Test – No Sign-Up | EduJunction',
    description:
      'Take a free demo mock test now – no sign-up needed. See real board-pattern questions, timer, instant score and step-by-step solutions.',
    h1: 'Try a Free Mock Test',
  },
];

for (const page of pages) {
  const t = escapeHtml(page.title);
  const d = escapeHtml(page.description);
  const h1 = escapeHtml(page.h1);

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
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${page.url}" />`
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
    /(<h1[^>]*>)[\s\S]*?(<\/h1>)/,
    `$1\n      ${h1}\n    $2`
  );

  fs.writeFileSync(path.join(distDir, page.outFile), html, 'utf8');
  console.log(`Prerendered ${page.outFile} -> ${page.url}`);
}
