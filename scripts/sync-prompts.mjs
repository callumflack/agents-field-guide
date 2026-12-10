import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const docs = new URL('../src/content/docs/prompts/', import.meta.url);
const metadataFile = new URL('../src/data/prompt-overview.json', import.meta.url);
const collectionHref = '/prompts/all/';

function requiredText(value, field, slug) {
  if (typeof value !== 'string' || !value.trim() || /[\n<>\[\]]/.test(value)) {
    throw new Error(`${slug}: set a plain-text ${field} in src/data/prompt-overview.json.`);
  }
  return value;
}

export function promptOverviewEntries() {
  const metadata = JSON.parse(readFileSync(metadataFile, 'utf8'));
  const seen = new Set();
  const entries = [];
  let group;
  for (const line of readFileSync(new URL('index.md', docs), 'utf8').split('\n')) {
    if (line.startsWith('## ')) group = line.slice(3);
    const match = line.match(/^- \[[^\]]+\]\((\/prompts\/([^/#]+)\/)\)/);
    if (!match || match[1] === collectionHref) continue;
    const [, href, slug] = match;
    if (seen.has(slug)) throw new Error(`Duplicate prompt in group index: ${slug}`);
    seen.add(slug);
    if (!group) throw new Error(`Prompt needs a group heading: ${slug}`);
    const record = metadata[slug];
    if (!record) throw new Error(`${slug}: add a curated entry to src/data/prompt-overview.json.`);
    const source = readFileSync(new URL(`${slug}.md`, docs), 'utf8');
    const page = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!page) throw new Error(`Missing prompt frontmatter: ${slug}`);
    const title = requiredText(record.title ?? parse(page[1]).title, 'title', slug);
    const description = requiredText(record.description, 'description', slug);
    const author = requiredText(record.author, 'author', slug);
    if (/^source:|\b(?:original post|archived source)\b/i.test(author)) {
      throw new Error(`${slug}: credit the author by name; keep provenance labels on the individual page.`);
    }
    if (/^draft[.!]?$/i.test(description)) throw new Error(`${slug}: replace Draft status with the entry's short description.`);
    let url;
    try { url = new URL(record.source); }
    catch { throw new Error(`${slug}: set a public source URL in prompt-overview.json.`); }
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new Error(`${slug}: source must be a public HTTP(S) URL.`);
    }
    if (!Array.isArray(record.prompts) || !record.prompts.length) {
      throw new Error(`${slug}: select at least one exact prompt in prompt-overview.json.`);
    }
    const blocks = [...page[2].matchAll(/^```(?:text|plaintext|plain|txt)\n([\s\S]*?)^```[ \t]*$/gm)].map(match => match[1].replace(/\n$/, ''));
    const prompts = record.prompts.map(selection => {
      if ((selection.block !== undefined) === (selection.excerpt !== undefined)) {
        throw new Error(`${slug}: each prompt selects either a 1-based block or an exact excerpt.`);
      }
      let text;
      if (selection.block !== undefined) {
        if (!Number.isInteger(selection.block) || selection.block < 1) throw new Error(`${slug}: block must be a positive integer.`);
        text = blocks[selection.block - 1];
      } else {
        text = selection.excerpt;
        if (typeof text !== 'string' || !page[2].includes(text)) throw new Error(`${slug}: selected excerpt no longer matches its source page. Review the selection.`);
      }
      if (typeof text !== 'string' || !text.trim() || /^```/m.test(text)) throw new Error(`${slug}: selected prompt is empty, missing or contains a fence. Review its selection.`);
      const label = selection.group === undefined ? undefined : requiredText(selection.group, 'group label', slug);
      return { text, group: label };
    });
    entries.push({ slug, href, group, title, description, author, source: url.href, prompts });
  }
  const missing = readdirSync(docs).filter(name => name.endsWith('.md') && !['index.md', 'all.md'].includes(name) && !seen.has(name.slice(0, -3)));
  if (missing.length) throw new Error(`Add prompts to their group in prompts/index.md: ${missing.join(', ')}`);
  const orphaned = Object.keys(metadata).filter(slug => !seen.has(slug));
  if (orphaned.length) throw new Error(`Remove unlisted overview records: ${orphaned.join(', ')}`);
  if (!entries.length) throw new Error('No prompts found in group index');
  return entries;
}

function promptBlocks(prompts) {
  const code = text => `\`\`\`text\n${text}\n\`\`\``;
  if (prompts.length === 1) return code(prompts[0].text);
  const groups = [];
  for (const prompt of prompts) {
    const previous = groups.at(-1);
    if (previous && prompt.group && previous.label === prompt.group) previous.prompts.push(prompt);
    else groups.push({ label: prompt.group, prompts: [prompt] });
  }
  return `<ul class="prompt-variants">\n${groups.map(({ label, prompts }) => `<li>\n\n${label ? `${label}:\n\n` : ''}${prompts.map(prompt => code(prompt.text)).join('\n\n')}\n\n</li>`).join('\n')}\n</ul>`;
}

export function syncPrompts({ check = false } = {}) {
  const sections = [];
  let group;
  for (const entry of promptOverviewEntries()) {
    if (entry.group !== group) {
      sections.push(`## ${entry.group}`);
      group = entry.group;
    }
    sections.push(`<section class="prompt-entry">\n\n<header class="prompt-entry-header">\n\n### [${entry.title}](${entry.href})\n\n${entry.description} <span class="prompt-source">[${entry.author}](${entry.source})</span>\n\n</header>\n\n${promptBlocks(entry.prompts)}\n\n</section>`);
  }
  const expected = `---\ntitle: "All prompts on one page"\ndescription: "Every prompt in the guide, with its source and individual page link."\n---\n\n<!-- Generated from the group index, prompt-overview.json and exact source selections. See docs/writing-guide.md#prompts. -->\n\n[Browse the prompts index](/prompts/).\n\n${sections.join('\n\n')}\n`;
  const output = new URL('all.md', docs);
  let actual = '';
  try { actual = readFileSync(output, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (actual === expected) return;
  if (check) throw new Error('The full prompts page is stale. Run npm run catalogue:sync.');
  writeFileSync(output, expected);
}
