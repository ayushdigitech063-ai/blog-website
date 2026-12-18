export function processBlogHtml(rawHtml = '') {
  if (!rawHtml || typeof window === 'undefined') {
    return { sanitizedHtml: rawHtml || '', headings: [] };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  // Remove unsafe tags
  doc.querySelectorAll('script, style, object, embed, form').forEach((el) => el.remove());

  // Strip event handlers and javascript: URLs
  doc.querySelectorAll('*').forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith('on') || val.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
  });

  // Extract H2 and H3 headings for Table of Contents
  const headings = [];
  const usedIds = new Set();

  doc.querySelectorAll('h2, h3').forEach((heading, index) => {
    const text = heading.textContent?.trim();
    if (!text) return;

    let id =
      heading.id ||
      text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') ||
      `section-${index + 1}`;

    if (usedIds.has(id)) {
      id = `${id}-${index + 1}`;
    }
    usedIds.add(id);
    heading.id = id;

    headings.push({
      id,
      text,
      level: heading.tagName.toLowerCase(),
    });
  });

  return {
    sanitizedHtml: doc.body.innerHTML,
    headings,
  };
}
