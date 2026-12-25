// Sestaví statický web do dist/.  node build.mjs          → čisté adresy (Vercel)
//                                 node build.mjs --html   → odkazy s .html (náhled z disku)
import { mkdirSync, rmSync, writeFileSync, cpSync, readFileSync } from 'node:fs';
import { pages, sitemap } from './src/pages.mjs';

const html = process.argv.includes('--html');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/en', { recursive: true });
cpSync('static', 'dist', { recursive: true });

// Česká typografie: nezlomitelná mezera za jednopísmennými slovy a mezi číslem a jednotkou. Jen v textu, ne v tazích.
const nbsp = s => s.replace(/<(script|style)[\s\S]*?<\/\1>|<[^>]+>|[^<]+/g, m => m[0] === '<' ? m
  : m.replace(/(^|[\s(„])([KkSsVvZzOoUuAaIi]) (?=\S)/g, '$1$2\u00a0').replace(/(Praha|Praze) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=\d{3}|Kč|minut|lekc|hodin|sezení|osob)/g, '$1\u00a0'));

for (const lang of ['cs', 'en']) for (const p of pages) {
  const link = slug => (html ? (slug || 'index') + '.html' : slug || (lang === 'cs' ? '/' : '/en'));
  const out = p.render({ lang, html, link });
  writeFileSync(`dist/${lang === 'en' ? 'en/' : ''}${p.slug || 'index'}.html`, lang === 'cs' ? nbsp(out) : out);
}
writeFileSync('dist/sitemap.xml', sitemap());
writeFileSync('dist/robots.txt', readFileSync('src/robots.txt'));
console.log(`dist/: ${pages.length * 2} stránek`);
