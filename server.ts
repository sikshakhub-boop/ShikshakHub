import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  app.use(vite.middlewares);

  // Serve static files if public exists
  app.use(express.static(path.resolve(__dirname, 'public')));

  // SPA Fallback: Serve index.html for all subpaths (e.g. /free-tools/teacher-salary-calculator)
  app.use('*', async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const template = await vite.transformIndexHtml(url, `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SikshakHub | शिक्षक हब - Nepal's Educator & Learning Platform</title>
    <meta name="description" content="Nepal's dedicated digital platform for government teachers, private school teachers, Shikshak Sewa Aayog (TSC) candidates, students, and schools." />
    <meta property="og:title" content="SikshakHub | शिक्षक हब - Nepal's Educator & Learning Platform" />
    <meta property="og:description" content="Nepal's dedicated digital platform for government teachers, private school teachers, Shikshak Sewa Aayog (TSC) candidates, students, and schools." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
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
