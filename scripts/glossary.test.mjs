import { test } from 'node:test';
import assert from 'node:assert/strict';
import { glossaryProblems, glossarySharedText } from '../src/lib/glossary.mjs';

const entry = term => `## ${term}\n\nDefinition.\n\n- Related: [Neighbour](#neighbour)\n- In the guide: [Page](/page/)\n\n`;
test('glossary structure accepts defined terms and single-line see entries', () => {
  assert.deepEqual(glossaryProblems(entry('Adapter') + '## Alias\n\nSee [Adapter](#adapter).\n'), []);
});
test('glossary rejects duplicate, unordered and malformed entries', () => {
  assert.match(glossaryProblems(entry('Zebra') + entry('Adapter')).join('\n'), /alphabetically/);
  assert.match(glossaryProblems(entry('Adapter') + entry('Adapter')).join('\n'), /duplicate/);
  assert.match(glossaryProblems('## Adapter\n\nDefinition.\n').join('\n'), /In the guide/);
  assert.match(glossaryProblems('## Adapter\n\n- In the guide: [Page](/page/)\n').join('\n'), /add a definition/);
  assert.match(glossaryProblems(entry('Adapter').replace('- Related:', 'Related:')).join('\n'), /use bullets/);
  assert.match(glossaryProblems(entry('Adapter') + '- Related: Again.\n').join('\n'), /one bullet/);
  assert.match(glossaryProblems(entry('Adapter').replace('- Related:', '- Also called:').replace('- In the guide:', '- Related:') + '- Also called: Again.\n- In the guide: [Page](/page/)\n').join('\n'), /order metadata/);
});
test('edition comparison ignores navigation and link destinations, retaining words and order', () => {
  const site = 'Intro\n## Adapter\n\nSee [Interface](#interface).';
  const vault = '[[Agents Field Guide]]\n## Adapter\n\nSee [[#Interface|Interface]].';
  assert.equal(glossarySharedText(site), glossarySharedText(vault));
  assert.notEqual(glossarySharedText(site), glossarySharedText(vault.replace('See', 'Read')));
});
