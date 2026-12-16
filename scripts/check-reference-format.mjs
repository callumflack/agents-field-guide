import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { parse } from 'parse5';

const children = node => (node.childNodes ?? []).filter(child => child.tagName);
const find = (node, predicate) => [ ...(predicate(node) ? [node] : []), ...(node.childNodes ?? []).flatMap(child => find(child, predicate)) ];
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;

export function checkReference(data, html, source) {
  const errors = [];
  if (!['verbatim-short', 'authored'].includes(data.referenceForm)) {
    return ['Set referenceForm to verbatim-short for a short source or authored for requested original writing; inspect the examples in docs/writing-guide.md#reference-examples.'];
  }
  if (data.referenceForm === 'authored') return errors;
  if (!data.description?.trim()) errors.push('Add a literal description of the source.');
  if (!source?.author || !source?.original_url) errors.push('Record author and original_url in sources/<slug>/source.json.');
  if (html === undefined) return errors;
  const articles = find(parse(html), node => node.tagName === 'article');
  if (articles.length !== 1) return [...errors, 'Render exactly one article.'];
  const article = articles[0];
  if (find(article, node => /^h[1-6]$/.test(node.tagName ?? '')).length) errors.push('Remove body headings: the short source follows the standard page title directly.');
  if (find(article, node => node.tagName === 'hr').length) errors.push('Remove the body divider from this short source.');
  if (find(article, node => node.tagName === 'li' && children(node).some(child => child.tagName === 'p')).length) errors.push('Use a compact list: remove blank lines between short list items.');
  const footer = children(article).at(-1);
  const links = footer ? find(footer, node => node.tagName === 'a') : [];
  if (footer?.tagName !== 'p' || !links.some(link => attr(link, 'href') === source?.original_url && text(link).includes(source?.author))) {
    errors.push('End the article with an ordinary paragraph linking the author name to the original source.');
  }
  const sourceLinks = find(article, node => node.tagName === 'a' && attr(node, 'href') === source?.original_url);
  if (sourceLinks.length !== 1) errors.push('Keep the original-source attribution once, at the end.');
  if (find(article, node => node.tagName === 'a' && /^https?:\/\//.test(text(node).trim())).length) errors.push('Use descriptive link text instead of displaying a raw URL.');
  return errors;
}

export function checkReferences(root, sourceOnly = false) {
  const errors = [];
  const directory = resolve(root, 'src/content/docs/references');
  for (const file of readdirSync(directory).filter(file => /\.mdx?$/.test(file) && !/^index\.mdx?$/.test(file))) {
    const slug = file.replace(/\.mdx?$/, '');
    const content = readFileSync(resolve(directory, file), 'utf8');
    const data = parseYaml(content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '') ?? {};
    let source;
    if (data.referenceForm === 'verbatim-short') {
      try { source = JSON.parse(readFileSync(resolve(root, 'sources', slug, 'source.json'), 'utf8')).sources?.[0]; }
      catch { /* checkReference reports missing provenance with its fix. */ }
    }
    const html = !sourceOnly && data.referenceForm === 'verbatim-short'
      ? readFileSync(resolve(root, 'dist/references', slug, 'index.html'), 'utf8') : undefined;
    errors.push(...checkReference(data, html, source).map(error => `${file}: ${error}`));
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const errors = checkReferences(process.cwd(), process.argv.includes('--source-only'));
  if (errors.length) { errors.forEach(error => console.error(error)); process.exitCode = 1; }
  else console.log('Reference forms pass; short sources retain the approved rendered structure.');
}
