// Every glossary link must reach a built page and, when it names one, a heading.
// Whether the linked page still teaches the term needs a reader; see docs/writing-guide.md#glossary.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { guideSite, legacyRedirects } from '../src/lib/navigation.mjs';
import { glossaryProblems, glossarySharedText } from '../src/lib/glossary.mjs';
import { readDocument } from '../src/lib/markdown-document.mjs';

const source = readDocument(readFileSync(join(process.cwd(), 'src/content/docs/glossary.md'), 'utf8')).body;
const structureProblems = glossaryProblems(source);
const privateFlag = process.argv.indexOf('--private');
if (privateFlag !== -1) {
  const privatePath = process.argv[privateFlag + 1];
  if (!privatePath) throw new Error('Pass the private glossary note path after --private.');
  const privateBody = readDocument(readFileSync(privatePath, 'utf8')).body;
  if (glossarySharedText(source) !== glossarySharedText(privateBody)) structureProblems.push('Public and private glossary words/order differ; align both editions, retaining their own link targets.');
}

const dist = join(process.cwd(), 'dist');
const origin = new URL(guideSite).origin;
const glossaryHref = '/glossary/';

function built(pathname) {
  const file = join(dist, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
  return existsSync(file) ? readFileSync(file, 'utf8') : undefined;
}

const page = built(glossaryHref);
if (!page) {
  console.error(`${glossaryHref}: not built.`);
  process.exit(1);
}

const article = page.match(/<article\b[\s\S]*?<\/article>/)?.[0] ?? '';
const links = [...article.matchAll(/ href="([^"]+)"/g)];
const problems = new Set(structureProblems);
for (const file of globSync('**/index.html', { cwd: dist })) {
  const html = readFileSync(join(dist, file), 'utf8');
  const hasMarginLayout = /<div class="nb-margin-layout\b/.test(html);
  if (hasMarginLayout !== (file === 'glossary/index.html')) {
    problems.add(`${file}: reserve the alphabet map layout for the glossary so other pages keep their header divider and spacing.`);
  }
}
if (!links.length) problems.add('check found no links inside <article>.');
for (const [, href] of links) {
  const url = new URL(href.replaceAll('&amp;', '&'), new URL(glossaryHref, guideSite));
  if (url.origin !== origin) continue;
  const target = built(url.pathname);
  const heading = decodeURIComponent(url.hash.slice(1));
  const moved = legacyRedirects[url.pathname.replace(/\/$/, '')];
  if (moved) problems.add(`${href}: moved to ${moved}.`);
  else if (!target) problems.add(`${href}: no built page.`);
  else if (heading && !target.includes(` id="${heading}"`)) problems.add(`${href}: no heading #${heading}.`);
}

for (const problem of problems) console.error(`Glossary link ${problem}`);
if (problems.size) process.exitCode = 1;
