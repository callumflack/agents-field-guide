export const visibleEntries = 6;

export function categoryEntryHref(categoryHref, href) {
  const pathname = new URL(href, 'https://field-guide.example').pathname;
  const entryHref = pathname.replace(/\/?$/, '/');
  if (entryHref !== categoryHref && !entryHref.startsWith(categoryHref)) {
    throw new Error(`${entryHref}: category URLs must be nested under ${categoryHref}.`);
  }
  return entryHref;
}

export function catalogueEntries(body) {
  return body.replace(/<!--[\s\S]*?-->/g, '').split('\n')
    .filter((line) => line.startsWith('- '));
}

export function catalogueEntryProblems(body) {
  return catalogueEntries(body).flatMap(entry => {
    const match = entry.match(/^- \[([^\]\n]+)\]\(([^\s)]+)\)([.!?]?)(?:\s+(.+))?$/);
    if (!match || /[`*<>]/.test(match[1])) {
      return [`${entry}: use a plain linked title: - [Title](url). Description.`];
    }
    if (!match[3] && !/[.!?]$/.test(match[1])) {
      return [`${entry}: add a full stop after the title link.`];
    }
    return match[4] ? [] : [`${entry}: add a literal description after the title.`];
  });
}

export function cataloguePageHrefs(body) {
  return catalogueEntries(body).flatMap((line) => {
    const href = line.match(/^- \[[^\]]+\]\((\/(?!\/)[^)#]+)\)/)?.[1];
    return href ? [href] : [];
  });
}

export function guidePageHref(file) {
  const path = file.match(/^src\/content\/docs\/(.+)\.mdx?$/)?.[1];
  if (!path) return undefined;
  const slug = path.replace(/(^|\/)index$/, '');
  return slug ? `/${slug.replace(/\/$/, '')}/` : '/';
}

export function entryExcerpt(entry) {
  const match = entry.match(/^(- (?:\[[^\]]+\]\([^)]+\)|\*\*.+?\*\*)\.?)(?: (.*))?$/);
  if (!match?.[2]) return entry;
  const firstSentence = match[2].match(/^.*?[.!?](?=\s|$)/)?.[0] ?? match[2];
  return `${match[1]} ${firstSentence}`;
}

export function cataloguePreview(body) {
  const entries = catalogueEntries(body);
  return { entries: entries.slice(0, visibleEntries), hasMore: entries.length > visibleEntries };
}
