import React, { useMemo } from 'react';

const ALLOWED_TAGS = new Set([
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'del',
  'ul', 'ol', 'li', 'blockquote', 'a', 'span', 'div',
]);

export function stripHtmlTags(input: string): string {
  if (!input) return '';
  if (!/<[a-z][\s\S]*>/i.test(input)) return input.trim();

  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(input, 'text/html');
    doc.querySelectorAll('.ql-ui').forEach((el) => el.remove());
    doc.querySelectorAll('br, p, div, li, h1, h2, h3, h4, h5, h6').forEach((el) => {
      el.insertAdjacentText('afterend', ' ');
    });
    return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  }

  return input
    .replace(/<span[^>]*class=["'][^"']*ql-ui[^"']*["'][^>]*>.*?<\/span>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeAndNormalizeQuillHtml(rawHtml: string): string {
  if (typeof DOMParser === 'undefined') return rawHtml;

  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');

  // Remove Quill UI helper spans
  doc.querySelectorAll('.ql-ui').forEach((el) => el.remove());

  // Remove empty spacer paragraphs like <p><br></p>
  doc.querySelectorAll('p').forEach((p) => {
    const text = (p.textContent || '').replace(/\u00a0/g, '').trim();
    const hasOnlyBr =
      p.children.length === 0 ||
      Array.from(p.children).every((c) => c.tagName.toLowerCase() === 'br');
    if (!text && hasOnlyBr) {
      p.remove();
    }
  });

  // Convert Quill v2 <ol> containing mixed data-list="bullet" / "ordered" into proper <ul> and <ol>
  doc.querySelectorAll('ol').forEach((ol) => {
    const listItems = Array.from(ol.children).filter(
      (c) => c.tagName.toLowerCase() === 'li'
    );
    const hasDataList = listItems.some((li) => li.hasAttribute('data-list'));
    if (!hasDataList) return;

    const fragment = doc.createDocumentFragment();
    let currentList: HTMLOListElement | HTMLUListElement | null = null;
    let currentType: 'ul' | 'ol' | null = null;

    listItems.forEach((li) => {
      const listType = li.getAttribute('data-list') === 'bullet' ? 'ul' : 'ol';
      li.removeAttribute('data-list');

      if (!currentList || currentType !== listType) {
        currentList = doc.createElement(listType);
        currentType = listType;
        fragment.appendChild(currentList);
      }
      currentList.appendChild(li);
    });

    ol.replaceWith(fragment);
  });

  // Sanitize all elements and attributes
  const walk = (node: Element) => {
    Array.from(node.children).forEach((child) => {
      const tag = child.tagName.toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) {
        if (
          tag === 'script' ||
          tag === 'style' ||
          tag === 'iframe' ||
          tag === 'object' ||
          tag === 'embed' ||
          tag === 'svg' ||
          tag === 'math' ||
          tag === 'template' ||
          tag === 'noscript'
        ) {
          child.remove();
        } else {
          const textNode = doc.createTextNode(child.textContent || '');
          child.replaceWith(textNode);
        }
        return;
      }

      Array.from(child.attributes).forEach((attr) => {
        const name = attr.name.toLowerCase();
        if (name.startsWith('on')) {
          child.removeAttribute(attr.name);
          return;
        }
        if (tag === 'a' && (name === 'href' || name === 'target' || name === 'rel')) {
          if (name === 'href') {
            const normalizedHref = attr.value.replace(/[\u0000-\u0020\u007F]+/g, '').trim();
            const isSafeHref =
              /^(https?:|mailto:|tel:)/i.test(normalizedHref) ||
              /^(\/|\.\.?\/|#)/.test(normalizedHref);
            if (!isSafeHref) {
              child.removeAttribute('href');
            }
          }
          return;
        }
        if (name !== 'class') {
          child.removeAttribute(attr.name);
        }
      });

      if (tag === 'a') {
        child.setAttribute('target', '_blank');
        child.setAttribute('rel', 'noopener noreferrer');
      }

      walk(child);
    });
  };

  walk(doc.body);
  return doc.body.innerHTML;
}

interface RichTextContentProps {
  content: string;
  className?: string;
}

export const RichTextContent: React.FC<RichTextContentProps> = ({
  content,
  className = '',
}) => {
  const isHtml = /<[a-z][\s\S]*>/i.test(content);

  const sanitizedHtml = useMemo(() => {
    if (!isHtml) return '';
    return sanitizeAndNormalizeQuillHtml(content);
  }, [content, isHtml]);

  if (!content.trim()) return null;

  if (!isHtml) {
    return (
      <div className={`whitespace-pre-line leading-relaxed ${className}`}>
        {content}
      </div>
    );
  }

  return (
    <div
      className={`rich-text-content ${className}`}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
};
