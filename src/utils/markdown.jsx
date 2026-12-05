import React from 'react';
import { Link } from '../components/Router';

function isAllowedHref(href) {
  if (!href) return false;
  if (href.startsWith('/') || href.startsWith('#')) return true;
  try {
    const parsed = new URL(href);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}

function renderInline(text, keyPrefix = 'in') {
  const tokens = [];
  const pattern =
    /(\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${idx++}`;
    if (match[2] && match[3]) {
      const label = match[2];
      const href = match[3];
      if (isAllowedHref(href)) {
        if (href.startsWith('/')) {
          tokens.push(
            <Link key={key} to={href} className="inline-link-text">
              {label}
            </Link>
          );
        } else {
          tokens.push(
            <a
              key={key}
              href={href}
              className="inline-link-text"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </a>
          );
        }
      } else {
        tokens.push(label);
      }
    } else if (match[4]) {
      tokens.push(<strong key={key}>{match[4]}</strong>);
    } else if (match[5]) {
      tokens.push(<em key={key}>{match[5]}</em>);
    } else if (match[6]) {
      tokens.push(
        <code key={key} className="md-inline-code">
          {match[6]}
        </code>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

export function slugifyHeading(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function extractHeadings(markdown = '') {
  return String(markdown)
    .replace(/\r\n/g, '\n')
    .split('\n')
    .filter((line) => line.trim().startsWith('## '))
    .map((line) => {
      const text = line.trim().slice(3).trim();
      return { text, id: slugifyHeading(text) };
    });
}

/**
 * Safe, zero-HTML-injection Markdown renderer for Tani Code content.
 * Converts Markdown directly into React elements without dangerouslySetInnerHTML.
 */
export function MarkdownContent({ content = '', className = 'md-content' }) {
  if (!content || !String(content).trim()) return null;

  const lines = String(content).replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <pre key={`code-${i}`} className="md-code-block">
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      blocks.push(<h3 key={`h3-${i}`}>{renderInline(trimmed.slice(4), `h3-${i}`)}</h3>);
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      const headingText = trimmed.slice(3).trim();
      blocks.push(
        <h2 key={`h2-${i}`} id={slugifyHeading(headingText)}>
          {renderInline(headingText, `h2-${i}`)}
        </h2>
      );
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote key={`bq-${i}`} className="md-quote">
          <p>{renderInline(quoteLines.join(' '), `bq-${i}`)}</p>
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `ul-${i}-${idx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="md-list">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, `ol-${i}-${idx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (collect consecutive text lines)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('## ') &&
      !lines[i].trim().startsWith('### ') &&
      !lines[i].trim().startsWith('> ') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p key={`p-${i}`}>{renderInline(paraLines.join(' '), `p-${i}`)}</p>
    );
  }

  return <div className={className}>{blocks}</div>;
}
