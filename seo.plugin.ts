import fs from 'node:fs';
import path from 'node:path';
import {Plugin, ResolvedConfig, runnerImport} from 'vite';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * After the build, writes one HTML file per page with that page's own title,
 * description and canonical address, plus sitemap.xml and robots.txt.
 */
export const seoPages = (): Plugin => {
  let config: ResolvedConfig;
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const load = async <T>(file: string) =>
        (await runnerImport<T>(path.resolve(config.root, file), {configFile: false, root: config.root})).module;
      const {PAGE_IDS, SITE_URL, pagePath} = await load<typeof import('./src/routes')>('src/routes.ts');
      const {getPageMetadata} = await load<typeof import('./src/seo')>('src/seo.ts');

      const outDir = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

      for (const page of PAGE_IDS) {
        const {title, description} = getPageMetadata(page);
        const url = SITE_URL + pagePath(page);
        const setContent = (html: string, attribute: string, value: string) =>
          html.replace(
            new RegExp(`(<meta\\s+${attribute}\\s+content=")[^"]*(")`),
            (_match, start, end) => start + escapeHtml(value) + end,
          );

        let html = template
          .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, (_match, start, end) => start + url + end);
        html = setContent(html, 'name="description"', description);
        html = setContent(html, 'property="og:title"', title);
        html = setContent(html, 'property="og:description"', description);
        html = setContent(html, 'property="og:url"', url);
        html = setContent(html, 'name="twitter:title"', title);
        html = setContent(html, 'name="twitter:description"', description);

        const dir = page === 'home' ? outDir : path.join(outDir, page);
        fs.mkdirSync(dir, {recursive: true});
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      }

      const entries = PAGE_IDS.map((page) => `  <url><loc>${SITE_URL}${pagePath(page)}</loc></url>`).join('\n');
      fs.writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    },
  };
};
