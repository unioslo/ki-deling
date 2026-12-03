/**
 * Adds a "Kopier" button inside every code block (<pre>) within `container`.
 * Used for prompt examples on assistent/usecase detail pages and in the modal.
 */
let toastTimer;

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2400);
}

function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch {}
  document.body.removeChild(ta);
}

const isEn = () => document.documentElement.lang === 'en';
const L = () => isEn()
  ? { toast: 'Copied to clipboard', copy: 'Copy', copied: 'Copied ✓', aria: 'Copy to clipboard' }
  : { toast: 'Kopiert til utklippstavlen', copy: 'Kopier', copied: 'Kopiert ✓', aria: 'Kopier til utklippstavlen' };

export function copyText(text) {
  const done = () => showToast(L().toast);
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}

export function addCopyButtons(container) {
  if (!container) return;
  container.querySelectorAll('pre').forEach(pre => {
    if (pre.parentElement?.classList.contains('prompt-wrap')) return;
    const wrap = document.createElement('div');
    wrap.className = 'prompt-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = L().copy;
    btn.setAttribute('aria-label', L().aria);
    btn.addEventListener('click', () => {
      copyText(pre.textContent);
      btn.textContent = L().copied;
      setTimeout(() => { btn.textContent = L().copy; }, 2000);
    });
    wrap.appendChild(btn);
  });
}
