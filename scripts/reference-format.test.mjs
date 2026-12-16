import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkReference, checkReferences } from './check-reference-format.mjs';

const data = { referenceForm: 'verbatim-short', description: 'Twelve terms from Lauren Tan.' };
const source = { author: 'Lauren Tan (@poteto)', original_url: 'https://x.com/poteto/status/2128224903812006072' };
const credit = `<p><a href="${source.original_url}">${source.author}, original post</a>.</p>`;
const body = '<p>learn new words. you can only ask for what you can imagine</p><ul><li>coyote time</li><li>hitstop</li></ul>';
const page = content => `<html><body><h1>Learn new words</h1><article>${content}</article></body></html>`;

test('the approved short form passes; the initial failed presentation is rejected', () => {
  assert.deepEqual(checkReference(data, page(body + credit), source), []);
  const failed = page(`<h2>Lauren Tan (@poteto)</h2>${credit}${body}<hr><h2>Callum Flack’s response</h2><p>response</p>`);
  const errors = checkReference(data, failed, source).join('\n');
  assert.match(errors, /Remove body headings/);
  assert.match(errors, /Remove the body divider/);
  assert.match(errors, /End the article/);
});

test('each formatting regression fails independently', () => {
  for (const [content, expected] of [
    [`<h2>Lauren Tan</h2>${body}${credit}`, /Remove body headings/],
    [`${body}<hr>${credit}`, /Remove the body divider/],
    [credit + body, /End the article/],
    [`${body}${credit}${credit}`, /attribution once/],
    [`<ul><li><p>coyote time</p></li></ul>${credit}`, /compact list/],
    [`${body}<p><a href="https://example.com">https://example.com</a></p>${credit}`, /descriptive link text/],
  ]) assert.match(checkReference(data, page(content), source).join('\n'), expected);
  assert.match(checkReference(data, page(body + credit), {}).join('\n'), /Record author/);
});

test('authored references may deliberately use sections, dividers and inline attribution', () => {
  const authored = page('<p>A summary of Karpathy’s notes.</p><h2>Working with agents</h2><p>Explanation.</p><hr><h2>Questions</h2><blockquote>Quoted questions.</blockquote>');
  assert.deepEqual(checkReference({ referenceForm: 'authored' }, authored), []);
});

test('a new reference cannot bypass the check by omitting its form', t => {
  const root = mkdtempSync(join(tmpdir(), 'reference-format-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const directory = join(root, 'src/content/docs/references');
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'index.md'), '---\ntitle: References\n---\n');
  writeFileSync(join(directory, 'new.md'), '---\ntitle: New reference\n---\nText.');
  assert.match(checkReferences(root, true).join('\n'), /new.md: Set referenceForm/);
  writeFileSync(join(directory, 'new.md'), '---\ntitle: New reference\nreferenceForm: authored\n---\nText.');
  assert.deepEqual(checkReferences(root, true), []);
});
