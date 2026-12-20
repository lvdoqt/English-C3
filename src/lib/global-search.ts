export interface SearchDoc {
  id: string;
  k: 'unit' | 'review' | 'lesson' | 'vocab' | 'exam';
  g: number;
  t: string;
  s: string;
  kw: string;
  u: string;
}

type KindFilter = 'all' | SearchDoc['k'];

const KIND_META: Record<SearchDoc['k'], { label: string; badge: string }> = {
  unit: { label: 'Unit', badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300' },
  review: { label: 'Ôn tập', badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
  lesson: { label: 'Bài học', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  vocab: { label: 'Từ vựng', badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  exam: { label: 'Đề thi', badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' },
};

let cachedIndex: (SearchDoc & { _t: string; _s: string; _kw: string })[] | null = null;
let loadPromise: Promise<(SearchDoc & { _t: string; _s: string; _kw: string })[]> | null = null;

function escapeHTML(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, ch => {
    switch (ch) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      case "'": return '&#39;';
      default: return ch;
    }
  });
}

function norm(text: string): string {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s/-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function loadIndex(baseUrl: string) {
  if (cachedIndex) return cachedIndex;
  if (loadPromise) return loadPromise;
  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  loadPromise = fetch(`${cleanBase}search-index.json`)
    .then(r => {
      if (!r.ok) throw new Error('Failed to load search index');
      return r.json() as Promise<SearchDoc[]>;
    })
    .then(rows => {
      cachedIndex = rows.map(doc => ({
        ...doc,
        _t: norm(doc.t),
        _s: norm(doc.s),
        _kw: norm(doc.kw),
      }));
      return cachedIndex;
    })
    .catch(() => {
      loadPromise = null;
      return [];
    });
  return loadPromise;
}

function queryDocs(
  docs: (SearchDoc & { _t: string; _s: string; _kw: string })[],
  rawQuery: string,
  kind: KindFilter,
  grade: number | null
): SearchDoc[] {
  const q = norm(rawQuery);
  const tokens = q ? q.split(' ').filter(Boolean) : [];

  const scored: { doc: SearchDoc; score: number }[] = [];
  for (const doc of docs) {
    if (kind !== 'all' && doc.k !== kind) continue;
    if (grade !== null && doc.g !== grade) continue;

    if (!tokens.length) {
      scored.push({ doc, score: doc.k === 'unit' ? 3 : doc.k === 'exam' ? 2 : 1 });
      continue;
    }

    let score = 0;
    let allMatched = true;
    for (const tok of tokens) {
      let tokScore = 0;
      if (doc._t === tok) tokScore = 20;
      else if (doc._t.startsWith(tok)) tokScore = 12;
      else if (doc._t.includes(tok)) tokScore = 8;
      if (doc._s.includes(tok)) tokScore = Math.max(tokScore, 4);
      if (doc._kw.includes(tok)) tokScore = Math.max(tokScore, 3);
      if (tokScore === 0) {
        allMatched = false;
        break;
      }
      score += tokScore;
    }
    if (!allMatched) continue;
    if (doc._t.includes(q)) score += 10;
    scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score || b.doc.g - a.doc.g || a.doc.t.localeCompare(b.doc.t, 'vi'));
  return scored.map(x => x.doc);
}

export function initGlobalSearchModal(baseUrl: string): void {
  const modal = document.getElementById('global-search-modal');
  const backdrop = document.getElementById('gs-backdrop');
  const closeBtn = document.getElementById('gs-close');
  const input = document.getElementById('gs-input') as HTMLInputElement | null;
  const resultsEl = document.getElementById('gs-results');
  const fullLink = document.getElementById('gs-full-link') as HTMLAnchorElement | null;

  if (!modal || !input || !resultsEl) return;

  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  let activeKind: KindFilter = 'all';
  let activeIndex = -1;
  let currentResults: SearchDoc[] = [];

  const renderResults = async () => {
    const q = input.value.trim();
    if (fullLink) {
      fullLink.href = q ? `${cleanBase}tim-kiem?q=${encodeURIComponent(q)}` : `${cleanBase}tim-kiem`;
    }
    resultsEl.innerHTML = `<div class="p-6 text-center text-sm text-gray-500 dark:text-gray-400">Đang tải dữ liệu tìm kiếm...</div>`;
    const docs = await loadIndex(cleanBase);
    currentResults = queryDocs(docs, q, activeKind, null).slice(0, 20);
    activeIndex = -1;

    if (!currentResults.length) {
      resultsEl.innerHTML = `<div class="p-8 text-center text-sm text-gray-500 dark:text-gray-400">Không tìm thấy kết quả phù hợp cho "<strong>${escapeHTML(q)}</strong>".</div>`;
      return;
    }

    resultsEl.innerHTML = currentResults.map((doc, i) => {
      const meta = KIND_META[doc.k];
      return `
        <a href="${escapeHTML(doc.u)}" data-gs-item="${i}" class="gs-item flex items-start gap-3 px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors border-b border-gray-100 dark:border-gray-700/60 last:border-0">
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold flex-shrink-0 mt-0.5 ${meta.badge}">${meta.label}</span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">${escapeHTML(doc.t)}</p>
            ${doc.s ? `<p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">${escapeHTML(doc.s)}</p>` : ''}
          </div>
          <span class="text-[11px] text-gray-400 flex-shrink-0 mt-0.5">Lớp ${doc.g}</span>
        </a>
      `;
    }).join('');
  };

  const paintActive = () => {
    resultsEl.querySelectorAll<HTMLElement>('[data-gs-item]').forEach((el, idx) => {
      el.classList.toggle('bg-blue-50', idx === activeIndex);
      el.classList.toggle('dark:bg-blue-900/30', idx === activeIndex);
      if (idx === activeIndex) el.scrollIntoView({ block: 'nearest' });
    });
  };

  const openModal = () => {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    input.focus();
    renderResults();
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-search]').forEach(trigger => {
    trigger.addEventListener('click', e => {
      e.preventDefault();
      openModal();
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', closeModal);

  let debounce: number | undefined;
  input.addEventListener('input', () => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(renderResults, 120);
  });

  modal.querySelectorAll<HTMLButtonElement>('[data-gs-kind]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeKind = (btn.dataset.gsKind || 'all') as KindFilter;
      modal.querySelectorAll<HTMLButtonElement>('[data-gs-kind]').forEach(b => {
        const on = b.dataset.gsKind === activeKind;
        b.className = on
          ? 'px-3 py-1 rounded-lg text-xs font-bold bg-blue-600 text-white cursor-pointer'
          : 'px-3 py-1 rounded-lg text-xs font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 cursor-pointer';
      });
      renderResults();
    });
  });

  window.addEventListener('keydown', e => {
    const targetTag = (e.target as HTMLElement)?.tagName;
    const isTyping = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT';

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) openModal();
      else closeModal();
      return;
    }

    if (e.key === '/' && !isTyping && modal.classList.contains('hidden')) {
      e.preventDefault();
      openModal();
      return;
    }

    if (modal.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    } else if (e.key === 'ArrowDown' && currentResults.length) {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % currentResults.length;
      paintActive();
    } else if (e.key === 'ArrowUp' && currentResults.length) {
      e.preventDefault();
      activeIndex = activeIndex <= 0 ? currentResults.length - 1 : activeIndex - 1;
      paintActive();
    } else if (e.key === 'Enter' && activeIndex >= 0 && currentResults[activeIndex]) {
      e.preventDefault();
      window.location.href = currentResults[activeIndex].u;
    }
  });
}

export function initSearchPage(baseUrl: string): void {
  const input = document.getElementById('sp-search-input') as HTMLInputElement | null;
  const kindSelect = document.getElementById('sp-kind-filter') as HTMLSelectElement | null;
  const gradeSelect = document.getElementById('sp-grade-filter') as HTMLSelectElement | null;
  const countEl = document.getElementById('sp-result-count');
  const listEl = document.getElementById('sp-results');
  if (!input || !listEl) return;

  const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get('q') || '';
  if (initialQ) input.value = initialQ;

  let limit = 40;

  const render = async () => {
    const q = input.value.trim();
    const kind = (kindSelect?.value || 'all') as KindFilter;
    const gradeVal = gradeSelect?.value ? Number(gradeSelect.value) : null;

    const url = new URL(window.location.href);
    if (q) url.searchParams.set('q', q);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url.toString());

    listEl.innerHTML = `<div class="p-8 text-center text-sm text-gray-500 dark:text-gray-400">Đang tìm kiếm...</div>`;
    const docs = await loadIndex(cleanBase);
    const hits = queryDocs(docs, q, kind, gradeVal);
    if (countEl) countEl.textContent = `${hits.length} kết quả`;

    if (!hits.length) {
      listEl.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-12 text-center">
          <div class="text-5xl mb-3">🔎</div>
          <p class="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">Không tìm thấy kết quả</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">Thử từ khóa khác như "present perfect", "cleft sentences", "urbanisation" hoặc bỏ bớt bộ lọc.</p>
        </div>
      `;
      return;
    }

    const visible = hits.slice(0, limit);
    listEl.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${visible.map(doc => {
          const meta = KIND_META[doc.k];
          return `
            <a href="${escapeHTML(doc.u)}" class="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-400 p-5 shadow-sm hover:shadow-md transition-all flex flex-col">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${meta.badge}">${meta.label}</span>
                <span class="text-xs font-semibold text-gray-400">Lớp ${doc.g}</span>
              </div>
              <h2 class="text-base font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-1">${escapeHTML(doc.t)}</h2>
              ${doc.s ? `<p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">${escapeHTML(doc.s)}</p>` : ''}
            </a>
          `;
        }).join('')}
      </div>
      ${hits.length > visible.length ? `
        <div class="mt-6 text-center">
          <button type="button" id="sp-more-btn" class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer">
            Xem thêm (${hits.length - visible.length} kết quả còn lại)
          </button>
        </div>
      ` : ''}
    `;

    listEl.querySelector('#sp-more-btn')?.addEventListener('click', () => {
      limit += 40;
      render();
    });
  };

  let timer: number | undefined;
  input.addEventListener('input', () => {
    limit = 40;
    window.clearTimeout(timer);
    timer = window.setTimeout(render, 120);
  });
  kindSelect?.addEventListener('change', () => { limit = 40; render(); });
  gradeSelect?.addEventListener('change', () => { limit = 40; render(); });

  render();
}
