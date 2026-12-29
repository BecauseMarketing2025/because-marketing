// Copies a signature with its design, not as code, so it can be pasted straight into an email program's settings.
export async function copySignature(html: string): Promise<boolean> {
  const box = document.createElement('div');
  box.innerHTML = html;
  box.style.cssText = 'position:fixed;left:-9999px;top:0;background:#fff;color:#1b1715';
  document.body.append(box);
  try {
    if (navigator.clipboard?.write && window.ClipboardItem) {
      const blob = (type: string, text: string) => new Blob([text], { type });
      await navigator.clipboard.write([new ClipboardItem({ 'text/html': blob('text/html', html), 'text/plain': blob('text/plain', box.innerText) })]);
      return true;
    }
    throw new Error('no clipboard');
  } catch {
    const r = document.createRange();
    r.selectNodeContents(box);
    const s = getSelection()!;
    s.removeAllRanges(); s.addRange(r);
    const ok = document.execCommand('copy');
    s.removeAllRanges();
    return ok;
  } finally { box.remove(); }
}
