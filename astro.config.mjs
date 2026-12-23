// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeResponsiveTables from './src/lib/rehype-responsive-tables.mjs';
import rehypeBlogContent from './src/lib/rehype-blog-content.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

// Sitemap <lastmod> for blog posts from their own frontmatter (updatedDate, else pubDate) and for
// /blog from the newest post. Other pages get the date of their last git commit, see pageDates
// below. A guessed date is worse than no date, since Google stops trusting lastmod on a site
// where it isn't accurate, so any page we can't date exactly gets none.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const postDates = new Map(
  fs.readdirSync(blogDir).filter((f) => f.endsWith('.md')).map((f) => {
    const fm = fs.readFileSync(new URL(f, blogDir), 'utf8').split(/^---\s*$/m)[1] || '';
    const pick = (k) => (fm.match(new RegExp(`^${k}:\\s*["']?([^"'\\r\\n]+)`, 'm')) || [])[1];
    const d = new Date(pick('updatedDate') || pick('pubDate'));
    return [f.replace(/\.md$/, ''), isNaN(d.getTime()) ? null : d];
  }).filter(([, d]) => d)
);
const newestPost = new Date(Math.max(...[...postDates.values()].map(Number)));

// Static pages (/, /services/*, /work/*, /team …): the newest commit that touched the page file or
// any file its content comes from (the section components and data it imports, followed down
// through their own imports). Site-wide chrome (layout, nav, footer, styles, scripts) is left out,
// so a footer tweak doesn't mark every page as updated. Needs full git history: the deploy
// workflow checks out with fetch-depth 0; on a shallow clone these pages simply get no lastmod.
// Dynamic routes ([slug], [topic]) and preview pages are not dated here.
const pageDates = (() => {
  const dates = new Map();
  const git = (args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).trim();
  try {
    if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
      console.warn('[sitemap] shallow git clone: static pages get no lastmod');
      return dates;
    }
    // newest commit date per file, from one log walk (newest first)
    const fileDate = new Map();
    let current;
    for (const line of git(['log', '--format=@%cI', '--name-only', '--', 'src']).split('\n')) {
      if (line.startsWith('@')) current = line.slice(1);
      else if (line && !fileDate.has(line)) fileDate.set(line, current);
    }
    const root = process.cwd();
    const chrome = /^src\/(layouts|styles|scripts)\/|^src\/components\/(Nav|Footer)\.astro$/;
    const resolve = (from, spec) => {
      const base = path.resolve(path.dirname(from), spec);
      return ['', '.astro', '.ts', '.js', '.mjs', '/index.ts', '/index.js'].map((ext) => base + ext).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
    };
    const sources = (file, seen = new Set()) => {
      const rel = path.relative(root, file).split(path.sep).join('/');
      if (seen.has(rel) || chrome.test(rel) || !/\.(astro|ts|js|mjs|json|md)$/.test(rel)) return seen;
      seen.add(rel);
      const code = fs.readFileSync(file, 'utf8');
      for (const [, spec] of code.matchAll(/(?:import|from)\s*['"](\.{1,2}\/[^'"]+)['"]/g)) {
        const dep = resolve(file, spec);
        if (dep) sources(dep, seen);
      }
      return seen;
    };
    const pagesDir = path.join(root, 'src', 'pages');
    const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
    for (const file of walk(pagesDir).filter((f) => f.endsWith('.astro') && !f.includes('['))) {
      const route = '/' + path.relative(pagesDir, file).split(path.sep).join('/').replace(/\.astro$/, '').replace(/(^|\/)index$/, '');
      const latest = [...sources(file)].map((f) => fileDate.get(f)).filter(Boolean).sort().pop();
      if (latest) dates.set(route.replace(/\/$/, '') || '/', new Date(latest));
    }
  } catch (e) {
    console.warn('[sitemap] git dates unavailable, static pages get no lastmod:', e.message);
  }
  return dates;
})();

// https://astro.build/config
export default defineConfig({
  site: 'https://klickspell.com',
  redirects: {
    '/work/the-blissful-soul': '/work/pragya-vijh',
    '/blog/how-we-achieved-a-99-pagespeed-score-a-real-world-web-performance-case-study-3e3n': '/blog/how-we-achieved-99-pagespeed-score-case-study',
    '/blog/why-whatsapp-web-doesn-t-work-without-whatsapp-on-your-mobile-app-fh3': '/blog/why-whatsapp-web-doesnt-work-without-whatsapp-on-your-mobile-app'
  },
  build: {
    format: 'file',
    inlineStylesheets: 'always'
  },
  markdown: {
    rehypePlugins: [rehypeResponsiveTables, rehypeBlogContent]
  },
  integrations: [sitemap({
    // Internal preview pages (noindex) stay out of the sitemap
    filter: (page) => !page.includes('/hero-3d-test'),
    serialize(item) {
      const path = new URL(item.url).pathname.replace(/\/$/, '');
      const post = path.match(/^\/blog\/([^/]+)$/);
      if (post && postDates.has(post[1])) item.lastmod = postDates.get(post[1]).toISOString();
      else if (path === '/blog') item.lastmod = newestPost.toISOString();
      else if (pageDates.has(path || '/')) item.lastmod = pageDates.get(path || '/').toISOString();
      return item;
    },
  })],
  // Hide the Astro dev toolbar pill on localhost (it never ships to staging/production anyway)
  devToolbar: { enabled: false }
});
