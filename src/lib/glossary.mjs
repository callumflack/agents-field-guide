export function glossaryProblems(body) {
  const sections = [...body.matchAll(/^## (.+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
  const problems = [];
  const terms = sections.map(([, term]) => term.trim());
  if (!terms.length) problems.push('Add glossary entries with ## headings.');
  if (new Set(terms.map(term => term.toLowerCase())).size !== terms.length) problems.push('Use one heading per term; remove duplicate headwords.');
  if (terms.some((term, i) => i && terms[i - 1].localeCompare(term, 'en') > 0)) problems.push('Sort glossary headwords alphabetically.');
  for (const [, term, content] of sections) {
    if (/^See (?:\[|\w)/.test(content.trim()) && !content.trim().includes('\n')) continue;
    if (!content.trim() || /^- |^#{1,6} /.test(content.trim())) problems.push(`${term}: add a definition before the metadata bullets.`);
    const labels = [...content.matchAll(/^- (Also called|Related|In the guide):/gm)].map(match => match[1]);
    if (!labels.includes('In the guide')) problems.push(`${term}: add an In the guide bullet linking the pages that teach it.`);
    if (new Set(labels).size !== labels.length) problems.push(`${term}: keep each metadata label to one bullet.`);
    if (/^(?:Also called|Related|In the guide):/m.test(content)) problems.push(`${term}: use bullets for glossary metadata.`);
    const order = ['Also called', 'Related', 'In the guide'];
    if (labels.some((label, i) => i && order.indexOf(labels[i - 1]) > order.indexOf(label))) problems.push(`${term}: order metadata as Also called, Related, In the guide.`);
  }
  return problems;
}

export function glossarySharedText(body) {
  return body.slice(body.indexOf('## '))
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, label) => label ?? target.replace(/^#/, ''))
    .replace(/\[([^\]]+)\]\([^\n)]+\)/g, '$1').trim();
}
