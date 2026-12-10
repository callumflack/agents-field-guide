import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { parse } from 'parse5';
import { promptOverviewEntries } from './sync-prompts.mjs';

const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
const hasClass = (node, name) => attr(node, 'class')?.split(/\s+/).includes(name);
const elements = node => (node.childNodes ?? []).filter(child => child.tagName);
const descendants = (node, predicate) => [...(predicate(node) ? [node] : []), ...(node.childNodes ?? []).flatMap(child => descendants(child, predicate))];
const text = node => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
const compact = value => value.replace(/\s+/g, ' ').trim();
const document = parse(readFileSync(new URL('../dist/prompts/all/index.html', import.meta.url), 'utf8'));
const entries = descendants(document, node => hasClass(node, 'prompt-entry'));
const expected = promptOverviewEntries();
assert.equal(entries.length, expected.length, 'Every curated prompt must render once. Run npm run catalogue:sync and rebuild.');
for (const [index, entry] of entries.entries()) {
  const record = expected[index];
  const children = elements(entry);
  assert.equal(children[0].tagName, 'header', `${record.slug}: title and description/credit must be grouped in a header.`);
  const header = elements(children[0]);
  assert.deepEqual(header.map(node => node.tagName), ['h3', 'p'], `${record.slug}: use a title then one description/credit paragraph.`);
  assert.equal(attr(elements(header[0])[0], 'href'), record.href, `${record.slug}: title must link to its individual page.`);
  const credit = descendants(header[1], node => hasClass(node, 'prompt-source'));
  assert.equal(credit.length, 1, `${record.slug}: one author credit after the description.`);
  assert.equal(compact(text(header[1])), `${record.description} ${record.author}`, `${record.slug}: description then author; keep extra provenance on the individual page.`);
  assert.equal(attr(elements(credit[0])[0], 'href'), record.source, `${record.slug}: link the author name to its source.`);
  assert.ok(children.slice(1).every(node => node.tagName === 'figure' || hasClass(node, 'prompt-variants')), `${record.slug}: only code or grouped code follows the header.`);
  assert.equal(descendants(entry, node => node.tagName === 'blockquote' || ['h4', 'h5', 'h6'].includes(node.tagName)).length, 0, `${record.slug}: no quote blocks or redundant prompt subheadings.`);
  const code = descendants(entry, node => node.tagName === 'pre').map(node => text(node).replace(/\n$/, ''));
  assert.deepEqual(code, record.prompts.map(prompt => prompt.text), `${record.slug}: rendered prompts must preserve the selected source bytes.`);
}
console.log(`Prompt overview: ${entries.length} entries pass structure, attribution and exact-text checks.`);
