import { marked } from 'marked';
import DOMPurify from 'dompurify';

// Configure marked for GFM + CommonMark
marked.setOptions({
  gfm: true,
  breaks: false,
});

/**
 * Render Markdown to sanitized HTML (client-side only, uses DOMPurify)
 */
export function renderMarkdown(markdown: string): string {
  const raw = marked.parse(markdown) as string;
  // DOMPurify only works in browser; in SSR context return raw
  if (typeof window === 'undefined') {
    return raw;
  }
  // DOMPurify is bundled (it used to be loaded from a CDN, so without
  // internet the preview was not sanitized).
  if (DOMPurify && typeof DOMPurify.sanitize === 'function') {
    return DOMPurify.sanitize(raw, {
      ADD_TAGS: ['input'],
      ADD_ATTR: ['type', 'checked', 'disabled'],
    });
  }
  return raw;
}

/**
 * Render Markdown to HTML for server-side use (no sanitization — content is trusted)
 */
export function renderMarkdownSSR(markdown: string): string {
  return marked.parse(markdown) as string;
}

/**
 * Extract plain text from Markdown
 */
export function markdownToText(markdown: string): string {
  const html = marked.parse(markdown) as string;
  return html.replace(/<[^>]+>/g, '').trim();
}
