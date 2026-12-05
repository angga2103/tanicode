import { parse } from 'yaml';

/**
 * Splits a Markdown document with YAML front matter (`--- ... ---`) into
 * `{ data, body }`. Safe for both LF and CRLF line endings.
 */
export function parseFrontMatter(rawText = '') {
  const normalized = String(rawText).replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized.trim() };
  }

  const endIndex = normalized.indexOf('\n---', 4);
  if (endIndex === -1) {
    return { data: {}, body: normalized.trim() };
  }

  const yamlBlock = normalized.slice(4, endIndex);
  const body = normalized.slice(endIndex + 4).replace(/^\n+/, '').trim();
  const parsed = parse(yamlBlock);

  return {
    data: parsed && typeof parsed === 'object' ? parsed : {},
    body,
  };
}
