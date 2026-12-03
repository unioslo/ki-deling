/**
 * Shared filter + modal logic for the assistent index page.
 * Config is read from a JSON data attribute on the root element:
 *   data-content-index='{"categories":[],"apps":[],
 *                        "resultLabel":"...",
 *                        "modalUrlBase":"...", "resultLabel":"..."}'
 */

import { addCopyButtons } from './prompt-copy.js';

const initialized = new WeakSet();

export function initContentIndex(root) {
  if (initialized.has(root)) return;
  initialized.add(root);

  const config = JSON.parse(root.dataset.contentIndex || '{}');
  const {
    categories = [],
    apps = [],
    resultLabel = 'oppføringer',
    modalUrlBase = '',
    showCopy = false,
    allLabel = 'Alle',
    countTemplate = 'Viser {n} av {total} {label}',
    copiedMsg = 'Prompt kopiert til utklippstavlen',
    categoryKeys = {},
  } = config;

  function get(id) {
    return root.querySelector(`#${id}`);
  }

  const state = { search: '', verktoy: 'ALL', kategori: 'ALL' };
  const cards = Array.from(root.querySelectorAll('.usecase-card'));

  // ── Filters ──────────────────────────────────────────────────────────────

  function buildFilters(containerId, values, group) {
    const c = get(containerId);
    if (!c) return;
    const mk = (val, lbl) => {
      const b = document.createElement('button');
      b.className = 'chip' + (val === 'ALL' ? ' is-active' : '');
      b.type = 'button';
      b.dataset.group = group;
      b.dataset.value = val;
      if (group === 'kategori' && categoryKeys[val]) b.dataset.cat = categoryKeys[val];
      b.textContent = lbl;
      b.setAttribute('aria-pressed', String(val === 'ALL'));
      c.appendChild(b);
    };
    mk('ALL', allLabel);
    values.filter(v => v !== 'Alle' && v !== 'All').forEach(v => mk(v, v));
    c.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip || !c.contains(chip)) return;
      const alreadyActive = chip.classList.contains('is-active');
      c.querySelectorAll('.chip').forEach(x => {
        x.classList.remove('is-active');
        x.setAttribute('aria-pressed', 'false');
      });
      if (alreadyActive && chip.dataset.value !== 'ALL') {
        const allChip = c.querySelector('.chip[data-value="ALL"]');
        if (allChip) { allChip.classList.add('is-active'); allChip.setAttribute('aria-pressed', 'true'); }
        state[group] = 'ALL';
      } else {
        chip.classList.add('is-active');
        chip.setAttribute('aria-pressed', 'true');
        state[group] = chip.dataset.value;
      }
      render();
    });
  }

  // ── Card matching ─────────────────────────────────────────────────────────

  function matches(card) {
    const q = state.search;
    const s = !q || (card.dataset.search || '').includes(q);
    const cardApps = JSON.parse(card.dataset.apps || '[]');
    const v = state.verktoy === 'ALL' || cardApps.includes('Alle') || cardApps.includes('All') || cardApps.includes(state.verktoy);
    const k = state.kategori === 'ALL' || card.dataset.category === state.kategori;
    return s && v && k;
  }

  function render() {
    let visible = 0;
    cards.forEach(c => { const ok = matches(c); c.style.display = ok ? '' : 'none'; if (ok) visible++; });
    const countEl = get('result-count');
    if (countEl) countEl.textContent = countTemplate.replace('{n}', visible).replace('{total}', cards.length).replace('{label}', resultLabel);
    const active = state.search || state.verktoy !== 'ALL' || state.kategori !== 'ALL';
    const resetBtn = get('reset-filters');
    if (resetBtn) resetBtn.hidden = !active;
    const noResults = get('no-results');
    if (noResults) noResults.style.display = visible === 0 ? '' : 'none';
  }

  // ── Modal ─────────────────────────────────────────────────────────────────

  let lastFocused = null;

  function openModal(slug) {
    const tpl = get(`uc-modal-${slug}`);
    if (!tpl) return;
    const card = cards.find(c => c.dataset.slug === slug);

    const titleEl = get('modal-title');
    if (titleEl) titleEl.textContent = card ? (card.querySelector('h3')?.textContent || '') : '';

    // Badge: category
    let bh = '';
    if (card?.dataset.category) bh += `<span class="badge badge--cat" data-cat="${categoryKeys[card.dataset.category] || 'general'}">${card.dataset.category}</span>`;
    const badgesEl = get('modal-badges');
    if (badgesEl) badgesEl.innerHTML = bh;

    const body = get('modal-body');
    if (body) { body.innerHTML = ''; body.appendChild(tpl.content.cloneNode(true)); if (showCopy) addCopyButtons(body); }

    const linkEl = get('modal-link');
    if (linkEl) linkEl.href = modalUrlBase + slug;

    // W3: proper focus management + aria-hidden
    lastFocused = document.activeElement;
    const overlay = get('modal-overlay');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    get('modal-close')?.focus();
  }

  function closeModal() {
    const overlay = get('modal-overlay');
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused instanceof HTMLElement && lastFocused.isConnected) lastFocused.focus();
  }

  // ── Copy prompt ───────────────────────────────────────────────────────────

  let toastTimer;
  function showToast(msg) {
    const t = get('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2400);
  }

  function copyPrompt(text) {
    if (!text) return;
    const done = () => showToast(copiedMsg);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fbCopy(text, done));
    } else {
      fbCopy(text, done);
    }
  }

  function fbCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch {}
    document.body.removeChild(ta);
  }

  // ── Tab trap in modal ─────────────────────────────────────────────────────

  const overlay = get('modal-overlay');
  if (overlay) {
    overlay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key !== 'Tab') return;
      const focusable = Array.from(overlay.querySelectorAll(
        'a[href], button:not(:disabled), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )).filter(el => el.getClientRects().length > 0);
      const first = focusable[0]; const last = focusable.at(-1);
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  }

  // ── Wire up ───────────────────────────────────────────────────────────────

  buildFilters('filter-verktoy', apps, 'verktoy');
  buildFilters('filter-kategori', categories, 'kategori');

  get('search')?.addEventListener('input', (e) => {
    state.search = e.target.value.trim().toLowerCase();
    render();
  });

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn || !root.contains(btn)) return;
    if (btn.dataset.action === 'open') openModal(btn.dataset.slug);
    if (btn.dataset.action === 'copy' && showCopy) copyPrompt(btn.dataset.prompt);
  });

  get('modal-close')?.addEventListener('click', closeModal);
  get('modal-close-2')?.addEventListener('click', closeModal);

  const modalCopyBtn = get('modal-copy');
  if (modalCopyBtn && showCopy) {
    modalCopyBtn.addEventListener('click', () => {
      const pre = get('modal-body')?.querySelector('pre');
      if (pre) copyPrompt(pre.textContent);
    });
  }

  get('reset-filters')?.addEventListener('click', () => {
    state.search = ''; state.verktoy = state.kategori = 'ALL';
    const searchEl = get('search');
    if (searchEl) searchEl.value = '';
    root.querySelectorAll('.chip').forEach(c => {
      const isAll = c.dataset.value === 'ALL';
      c.classList.toggle('is-active', isAll);
      c.setAttribute('aria-pressed', String(isAll));
    });
    render();
  });

  render();
}
