export const parseGenerationResponse = (responseText) => {
  const safeText = typeof responseText === 'string' ? responseText : '';
  let code = '';
  let description = safeText.trim();

  // 1) Preferred: fenced block with html language (```html, ```HTML, ``` html, etc.)
  const htmlFenceRegex = /```[\t ]*html[\t ]*\n([\s\S]*?)```/i;
  const htmlMatch = safeText.match(htmlFenceRegex);
  if (htmlMatch) {
    const fullMatch = htmlMatch[0];
    code = (htmlMatch[1] || '').trim();
    description = safeText.replace(fullMatch, '').trim();
    return { description, code };
  }

  // 2) Any fenced block as fallback.
  const anyFenceRegex = /```[\t ]*\w*[\t ]*\n([\s\S]*?)```/;
  const anyMatch = safeText.match(anyFenceRegex);
  if (anyMatch) {
    const fullMatch = anyMatch[0];
    code = (anyMatch[1] || '').trim();
    description = safeText.replace(fullMatch, '').trim();
    return { description, code };
  }

  // 3) No fences: if it looks like raw HTML, use whole response as code.
  if (/<html[\s>]/i.test(safeText) || /<!doctype html>/i.test(safeText)) {
    code = safeText.trim();
    description = 'Generated HTML application.';
    return { description, code };
  }

  return { description, code };
};