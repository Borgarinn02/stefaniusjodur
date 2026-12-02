// @ts-check
import { defineConfig } from 'astro/config';

// Hosting: GitHub Pages with the custom domain stefaniusjodur.is (DNS at Cloudflare).
// To serve from a sub-path again (e.g. borgarinn02.github.io/stefaniusjodur), set SITE and BASE accordingly.
const SITE = 'https://stefaniusjodur.is';
const BASE = '/';

/** Prefix site-absolute links/images inside Markdown content ("/images/x.jpg") with BASE. */
function rehypeBase() {
  const prefix = BASE.replace(/\/$/, '');
  const fix = (v) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') && !v.startsWith(prefix + '/') ? prefix + v : v);
  const walk = (node) => {
    if (node.type === 'element') {
      if (node.properties?.src) node.properties.src = fix(node.properties.src);
      if (node.properties?.href) node.properties.href = fix(node.properties.href);
    }
    node.children?.forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: SITE,
  base: BASE,
  markdown: { rehypePlugins: [rehypeBase] },
});
