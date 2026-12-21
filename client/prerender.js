import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const templatePath = path.resolve(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf-8');

// Import the SSR bundle
const { render, ROUTES_METADATA } = await import('./dist-ssr/entry-server.js');

const routes = Object.keys(ROUTES_METADATA);

for (const route of routes) {
  const { html, meta } = render(route);
  const canonicalUrl = `https://viscommerce.com${meta.path === '/' ? '' : meta.path}`;

  let pageHtml = template;

  // 1. Replace Title
  pageHtml = pageHtml.replace(/<title>.*?<\/title>/i, () => `<title>${meta.title}</title>`);

  // 2. Replace Meta Description
  pageHtml = pageHtml.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="description" content="${meta.description}" />`
  );

  // 3. Replace Meta Keywords
  pageHtml = pageHtml.replace(
    /<meta\s+name="keywords"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="keywords" content="${meta.keywords}" />`
  );

  // 4. Replace Canonical Link
  pageHtml = pageHtml.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    () => `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // 5. Replace OpenGraph Title, Description, URL
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:title" content="${meta.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:description" content="${meta.description}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    () => `<meta property="og:url" content="${canonicalUrl}" />`
  );

  // 6. Replace Twitter Title, Description
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="twitter:title" content="${meta.title}" />`
  );
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    () => `<meta name="twitter:description" content="${meta.description}" />`
  );

  // 6b. Replace social preview image when the route has its own (e.g. /c-suite/<role>)
  if (meta.image) {
    pageHtml = pageHtml.replace(
      /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/is,
      () => `<meta property="og:image" content="${meta.image}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/is,
      () => `<meta name="twitter:image" content="${meta.image}" />`
    );
  }

  // 7. Inject Route Schema if available
  if (meta.schema && route !== '/') {
    const schemaTag = `<script type="application/ld+json" id="route-schema-jsonld">\n${JSON.stringify(meta.schema, null, 2)}\n  </script>`;
    pageHtml = pageHtml.replace('</head>', () => `  ${schemaTag}\n</head>`);
  }

  // 8. Inject Server-Rendered HTML into #root safely (avoid regex $ token corruption and tag mismatch)
  const rootStartTag = '<div id="root">';
  const rootStartIdx = pageHtml.indexOf(rootStartTag);
  const noscriptIdx = pageHtml.indexOf('<noscript>', rootStartIdx);

  if (rootStartIdx !== -1 && noscriptIdx !== -1) {
    const closingDivIdx = pageHtml.lastIndexOf('</div>', noscriptIdx);
    if (closingDivIdx > rootStartIdx) {
      pageHtml =
        pageHtml.slice(0, rootStartIdx) +
        `<div id="root">${html}</div>` +
        pageHtml.slice(closingDivIdx + 6);
    } else {
      pageHtml = pageHtml.replace(
        /<div id="root">[\s\S]*?<\/div>(\s*<noscript>)/i,
        (_, noscript) => `<div id="root">${html}</div>${noscript}`
      );
    }
  } else {
    pageHtml = pageHtml.replace(
      /<div id="root">[\s\S]*?<\/div>(\s*<noscript>)/i,
      (_, noscript) => `<div id="root">${html}</div>${noscript}`
    );
  }

  // 9. Write out to target directory
  const relativeSubpath = route === '/' ? '' : route.replace(/^\//, '');
  const outDir = relativeSubpath ? path.resolve(distDir, relativeSubpath) : distDir;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.resolve(outDir, 'index.html'), pageHtml, 'utf-8');

  // Also write flat .html file to completely eliminate web server / proxy trailing-slash directory 301 redirects
  if (relativeSubpath) {
    fs.writeFileSync(path.resolve(distDir, `${relativeSubpath}.html`), pageHtml, 'utf-8');
  }

  console.log(`Prerendered: ${route} -> ${path.relative(distDir, path.resolve(outDir, 'index.html'))} & ${relativeSubpath ? `${relativeSubpath}.html` : ''}`);
}

// Clean up dist-ssr
fs.rmSync(path.resolve(__dirname, 'dist-ssr'), { recursive: true, force: true });
console.log('✓ All subpages successfully prerendered into static HTML files.');
