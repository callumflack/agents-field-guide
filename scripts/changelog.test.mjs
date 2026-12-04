import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pageAdditions } from '../src/lib/changelog.mjs';
import { cataloguePageHrefs } from '../src/lib/catalogue.mjs';
import { categoryGroups } from '../src/lib/navigation.mjs';

test('addition dates survive edits, renames and a shallow build checkout; uncommitted pages are omitted', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'field-guide-changelog-'));
  const git = (...args) => execFileSync('git', args, { cwd, stdio: 'pipe' });
  const commit = (date) => execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.test', 'commit', '-m', 'Fixture'], {
    cwd, stdio: 'pipe', env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
  });
  try {
    git('init');
    writeFileSync(join(cwd, 'original.md'), 'Original page\n');
    git('add', '.');
    commit('2026-11-10T12:00:00+10:00');
    git('mv', 'original.md', 'renamed.md');
    commit('2026-11-11T12:00:00+10:00');
    writeFileSync(join(cwd, 'renamed.md'), 'Edited page\n');
    writeFileSync(join(cwd, 'new.md'), 'New page\n');
    git('add', '.');
    commit('2026-11-12T12:00:00+10:00');
    writeFileSync(join(cwd, 'pending.md'), 'Pending\n');

    const pages = [
      { file: 'renamed.md', title: 'Original', href: '/original/' },
      { file: 'pending.md', title: 'Pending', href: '/pending/' },
      { file: 'new.md', title: 'New', href: '/new/' },
    ];
    const expected = [
      { href: '/new/', date: '2026-11-12' },
      { href: '/original/', date: '2026-11-10' },
    ];
    assert.deepEqual(pageAdditions(pages, cwd).map(({ href, date }) => ({ href, date })), expected);

    mkdirSync(join(cwd, 'references'));
    renameSync(join(cwd, 'renamed.md'), join(cwd, 'references/renamed.md'));
    pages[0] = { ...pages[0], file: 'references/renamed.md', previousFile: 'renamed.md' };
    assert.deepEqual(pageAdditions(pages, cwd).map(({ href, date }) => ({ href, date })), expected);

    const shallow = join(cwd, 'shallow-build');
    git('clone', '--depth', '1', `file://${cwd}`, shallow);
    assert.throws(() => pageAdditions(pages, shallow), /full Git history/);
    execFileSync(process.execPath, [fileURLToPath(new URL('./ensure-git-history.mjs', import.meta.url))], {
      cwd: shallow, stdio: 'pipe',
    });
    assert.deepEqual(pageAdditions(pages, shallow).map(({ href, date }) => ({ href, date })), expected);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test('reader notes stay brief, link to public pages and occur once per page and day', () => {
  const updates = JSON.parse(readFileSync(new URL('../src/data/changelog.json', import.meta.url), 'utf8'));
  // Only catalogue pages get an automatic addition; a note is the only record of a new top-level page.
  const cataloguePages = new Set(categoryGroups.flatMap(({ segment }) => cataloguePageHrefs(
    readFileSync(new URL(`../src/content/docs${segment}/index.md`, import.meta.url), 'utf8'),
  )));
  const seen = new Set();
  for (const { date, title, href, note } of updates) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10), date);
    assert.ok(title.trim());
    assert.match(href, /^\/(?:[a-z0-9-]+\/)+$/);
    const stem = href.replace(/\/$/, '');
    const files = [`${stem}.md`, `${stem}.mdx`, `${stem}/index.md`, `${stem}/index.mdx`];
    const target = files.map((file) => new URL(`../src/content/docs${file}`, import.meta.url)).find(existsSync);
    assert.ok(target, `${href} must resolve`);
    assert.doesNotMatch(readFileSync(target, 'utf8'), /^draft: true$/m);
    if (cataloguePages.has(href)) {
      const [addition] = pageAdditions([{ file: fileURLToPath(target), title }], fileURLToPath(new URL('..', import.meta.url)));
      assert.notEqual(addition?.date, date, `${title}: same-day edits belong to the new-page addition`);
    }
    assert.ok(note.trim().split(/\s+/).length <= 12, `${title}: keep the change description within twelve words`);
    assert.match(note, /^[^.!?]+[.!?]$/u, `${title}: use one sentence`);
    const key = `${date}:${href}`;
    assert.ok(!seen.has(key), `${key} is repeated`);
    seen.add(key);
  }
});
