import 'dotenv/config';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { TEACHER_TRANSFER_SEO, TRANSFER_FAQS } from './src/data/teacherTransferData';
import { apiRouter } from './server/apiRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildTeacherTransferJsonLd(): string {
  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${TEACHER_TRANSFER_SEO.canonicalUrl}#webpage`,
        url: TEACHER_TRANSFER_SEO.canonicalUrl,
        name: TEACHER_TRANSFER_SEO.title,
        description: TEACHER_TRANSFER_SEO.description,
        inLanguage: 'ne',
        isPartOf: {
          '@type': 'WebSite',
          name: TEACHER_TRANSFER_SEO.siteName,
          url: 'https://sikshakhub.com/',
        },
        breadcrumb: {
          '@id': `${TEACHER_TRANSFER_SEO.canonicalUrl}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${TEACHER_TRANSFER_SEO.canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'गृहपृष्ठ',
            item: 'https://sikshakhub.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: TEACHER_TRANSFER_SEO.h1,
            item: TEACHER_TRANSFER_SEO.canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: TRANSFER_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.questionNp,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answerNp,
          },
        })),
      },
    ],
  };

  return `<script id="teacher-transfer-jsonld" type="application/ld+json">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>`;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Mount backend API routes before Vite SPA fallback
  app.use('/api', apiRouter);

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  app.use(vite.middlewares);

  // Serve static files if public exists
  app.use(express.static(path.resolve(__dirname, 'public')));

  // SPA Fallback: Serve index.html for all subpaths (e.g. /free-tools/teacher-salary-calculator, /teacher-transfer/)
  app.use('*', async (req, res, next) => {
    const url = req.originalUrl;
    const cleanPath = (url.split('?')[0] || '/').replace(/^\/en(?=\/|$)/, '');
    const isTeacherTransfer =
      cleanPath === '/teacher-transfer' || cleanPath.startsWith('/teacher-transfer/');

    const htmlLang = isTeacherTransfer ? 'ne' : 'en';
    const pageTitle = isTeacherTransfer
      ? TEACHER_TRANSFER_SEO.title
      : "SikshakHub | शिक्षक हब - Nepal's Educator & Learning Platform";
    const pageDesc = isTeacherTransfer
      ? TEACHER_TRANSFER_SEO.description
      : "Nepal's dedicated digital platform for government teachers, private school teachers, Shikshak Sewa Aayog (TSC) candidates, students, and schools.";
    const siteName = isTeacherTransfer
      ? TEACHER_TRANSFER_SEO.siteName
      : 'SikshakHub';
    const extraHeadTags = isTeacherTransfer
      ? `    <meta name="keywords" content="${escapeHtmlAttr([TEACHER_TRANSFER_SEO.primaryKeyword, ...TEACHER_TRANSFER_SEO.secondaryKeywords].join(', '))}" />
    <link rel="canonical" href="${escapeHtmlAttr(TEACHER_TRANSFER_SEO.canonicalUrl)}" />
    <meta property="og:url" content="${escapeHtmlAttr(TEACHER_TRANSFER_SEO.canonicalUrl)}" />
    <meta property="og:site_name" content="${escapeHtmlAttr(siteName)}" />
    <meta name="twitter:title" content="${escapeHtmlAttr(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(pageDesc)}" />
    ${buildTeacherTransferJsonLd()}`
      : `    <meta property="og:site_name" content="${escapeHtmlAttr(siteName)}" />`;

    try {
      const template = await vite.transformIndexHtml(url, `<!doctype html>
<html lang="${htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtmlAttr(pageTitle)}</title>
    <meta name="description" content="${escapeHtmlAttr(pageDesc)}" />
    <meta property="og:title" content="${escapeHtmlAttr(pageTitle)}" />
    <meta property="og:description" content="${escapeHtmlAttr(pageDesc)}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
${extraHeadTags}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  </head>
  <body class="font-sans antialiased text-slate-800 bg-slate-50 selection:bg-emerald-500 selection:text-white">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`);

      res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
