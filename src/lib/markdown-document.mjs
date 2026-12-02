import { parse } from 'yaml';

export function readDocument(source) {
  if (source === undefined) return undefined;
  const header = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  return { metadata: header ? parse(header[1]) ?? {} : {}, body: source.slice(header?.[0].length ?? 0) };
}
